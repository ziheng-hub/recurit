// サイト全体にユーザー名とパスワードをかける（Basic認証）
// ユーザー名とパスワードは、このファイルには書かずに Netlify の環境変数に設定する
//   BASIC_AUTH_USER … ユーザー名
//   BASIC_AUTH_PASS … パスワード
// 環境変数が未設定のときは、誰も入れない（安全側に倒す）

export default async (request, context) => {
  const user = Netlify.env.get("BASIC_AUTH_USER");
  const pass = Netlify.env.get("BASIC_AUTH_PASS");
  const auth = request.headers.get("authorization") || "";

  if (user && pass && auth.startsWith("Basic ")) {
    let decoded = "";
    try {
      decoded = atob(auth.slice(6));
    } catch (e) {
      decoded = "";
    }
    const i = decoded.indexOf(":");
    if (i >= 0 && decoded.slice(0, i) === user && decoded.slice(i + 1) === pass) {
      return context.next();
    }
  }

  return new Response("ユーザー名とパスワードが必要です", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="roadmap", charset="UTF-8"',
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
};

export const config = { path: "/*" };
