declare namespace Cloudflare {
  interface Env {
    DB: D1Database;
    BUCKET: R2Bucket;
  }
}
declare namespace Cloudflare {
  interface Env {
    ADMIN_INVITE_KEY?: string;
  }
}
