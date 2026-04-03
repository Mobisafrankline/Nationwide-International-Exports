import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-7a3e7b1a/health", (c) => {
  return c.json({ status: "ok" });
});

// ── AUTH: Register (Sign Up) ──────────────────────────────────────────────────
app.post("/make-server-7a3e7b1a/auth/register", async (c) => {
  try {
    const { email, password, name, company, role } = await c.req.json();

    if (!email || !password || !name || !role) {
      return c.json({ error: "Missing required fields: email, password, name, role" }, 400);
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, company: company || "", role },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true,
    });

    if (error) {
      console.log(`Registration error for ${email}: ${error.message}`);
      return c.json({ error: `Registration failed: ${error.message}` }, 400);
    }

    console.log(`User registered successfully: ${email} as ${role}`);
    return c.json({ user: data.user, message: "Account created successfully" }, 201);
  } catch (err) {
    console.log(`Unexpected error during registration: ${err}`);
    return c.json({ error: `Server error during registration: ${err}` }, 500);
  }
});

// ── AUTH: Get User Profile ────────────────────────────────────────────────────
app.get("/make-server-7a3e7b1a/auth/me", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    if (!accessToken) {
      return c.json({ error: "No authorization token provided" }, 401);
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (error || !user) {
      console.log(`Auth token verification failed: ${error?.message}`);
      return c.json({ error: "Invalid or expired token" }, 401);
    }

    return c.json({
      id: user.id,
      email: user.email,
      name: user.user_metadata?.name || "",
      company: user.user_metadata?.company || "",
      role: user.user_metadata?.role || "buyer",
    });
  } catch (err) {
    console.log(`Error fetching user profile: ${err}`);
    return c.json({ error: `Server error fetching profile: ${err}` }, 500);
  }
});

// ── CONTACT: Submit Form ──────────────────────────────────────────────────────
app.post("/make-server-7a3e7b1a/contact", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, subject, message, role } = body;

    if (!name || !email || !message) {
      return c.json({ error: "Name, email and message are required" }, 400);
    }

    const id = `contact_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const submission = { id, name, email, subject, message, role, createdAt: new Date().toISOString() };
    await kv.set(id, submission);

    console.log(`Contact form submitted by ${name} (${email})`);
    return c.json({ success: true, message: "Your message has been received. We'll respond within 24 hours." });
  } catch (err) {
    console.log(`Error processing contact form: ${err}`);
    return c.json({ error: `Failed to submit contact form: ${err}` }, 500);
  }
});

// ── Helper: verify admin ──────────────────────────────────────────────────────
async function verifyAdmin(authHeader: string | undefined) {
  if (!authHeader) return null;
  const accessToken = authHeader.split(" ")[1];
  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) return null;
  if (user.user_metadata?.role !== "admin") return null;
  return user;
}

// ── BLOG POSTS ────────────────────────────────────────────────────────────────
app.get("/make-server-7a3e7b1a/blog", async (c) => {
  try {
    const posts = await kv.getByPrefix("blog_post_");
    const sorted = posts.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return c.json({ posts: sorted });
  } catch (err) {
    console.log(`Error fetching blog posts: ${err}`);
    return c.json({ error: `Failed to fetch blog posts: ${err}` }, 500);
  }
});

app.post("/make-server-7a3e7b1a/blog", async (c) => {
  try {
    const admin = await verifyAdmin(c.req.header("Authorization"));
    if (!admin) return c.json({ error: "Admin authorization required" }, 401);

    const body = await c.req.json();
    const { title, excerpt, content, category, image, readTime } = body;
    if (!title || !content || !category) {
      return c.json({ error: "title, content, and category are required" }, 400);
    }

    const id = `blog_post_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const post = {
      id,
      title,
      excerpt: excerpt || content.substring(0, 160) + "...",
      content,
      category,
      image: image || "",
      readTime: readTime || "5 min read",
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
      featured: false,
      createdAt: new Date().toISOString(),
      authorId: admin.id,
    };
    await kv.set(id, post);
    console.log(`Blog post created: "${title}" by admin ${admin.email}`);
    return c.json({ post }, 201);
  } catch (err) {
    console.log(`Error creating blog post: ${err}`);
    return c.json({ error: `Failed to create blog post: ${err}` }, 500);
  }
});

app.delete("/make-server-7a3e7b1a/blog/:id", async (c) => {
  try {
    const admin = await verifyAdmin(c.req.header("Authorization"));
    if (!admin) return c.json({ error: "Admin authorization required" }, 401);

    const id = c.req.param("id");
    await kv.del(id);
    console.log(`Blog post deleted: ${id} by admin ${admin.email}`);
    return c.json({ success: true });
  } catch (err) {
    console.log(`Error deleting blog post: ${err}`);
    return c.json({ error: `Failed to delete blog post: ${err}` }, 500);
  }
});

// ── EXPORT GUIDES ─────────────────────────────────────────────────────────────
app.get("/make-server-7a3e7b1a/guides", async (c) => {
  try {
    const guides = await kv.getByPrefix("export_guide_");
    const sorted = guides.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return c.json({ guides: sorted });
  } catch (err) {
    console.log(`Error fetching export guides: ${err}`);
    return c.json({ error: `Failed to fetch guides: ${err}` }, 500);
  }
});

app.post("/make-server-7a3e7b1a/guides", async (c) => {
  try {
    const admin = await verifyAdmin(c.req.header("Authorization"));
    if (!admin) return c.json({ error: "Admin authorization required" }, 401);

    const body = await c.req.json();
    const { title, desc, content, category, pages, fileUrl } = body;
    if (!title || !category) {
      return c.json({ error: "title and category are required" }, 400);
    }

    const id = `export_guide_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const guide = {
      id,
      title,
      desc: desc || "",
      content: content || "",
      category,
      pages: pages || "N/A",
      format: "PDF",
      fileUrl: fileUrl || "",
      createdAt: new Date().toISOString(),
      authorId: admin.id,
    };
    await kv.set(id, guide);
    console.log(`Export guide created: "${title}" by admin ${admin.email}`);
    return c.json({ guide }, 201);
  } catch (err) {
    console.log(`Error creating export guide: ${err}`);
    return c.json({ error: `Failed to create export guide: ${err}` }, 500);
  }
});

app.delete("/make-server-7a3e7b1a/guides/:id", async (c) => {
  try {
    const admin = await verifyAdmin(c.req.header("Authorization"));
    if (!admin) return c.json({ error: "Admin authorization required" }, 401);

    const id = c.req.param("id");
    await kv.del(id);
    console.log(`Export guide deleted: ${id} by admin ${admin.email}`);
    return c.json({ success: true });
  } catch (err) {
    console.log(`Error deleting export guide: ${err}`);
    return c.json({ error: `Failed to delete export guide: ${err}` }, 500);
  }
});

Deno.serve(app.fetch);