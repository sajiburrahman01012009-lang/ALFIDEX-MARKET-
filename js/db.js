// ছোট Supabase ক্লায়েন্ট
var DB = (function () {
  var c = window.ALFIDEX || {}, T = "alfidex_admin_session";
  function on() { return !!(c.SUPABASE_URL && c.SUPABASE_ANON_KEY); }
  function sess() { try { return JSON.parse(localStorage.getItem(T) || "null"); } catch (_) { return null; } }
  function saveSess(s) { localStorage.setItem(T, JSON.stringify(s)); }
  function hdr(auth) {
    var s = sess();
    var h = { "apikey": c.SUPABASE_ANON_KEY, "Content-Type": "application/json" };
    if (auth && s && s.access_token) h["Authorization"] = "Bearer " + s.access_token;
    else h["Authorization"] = "Bearer " + c.SUPABASE_ANON_KEY;
    return h;
  }
  function req(path, o, auth) {
    o = o || {};
    o.headers = Object.assign({}, hdr(auth), o.headers || {});
    return fetch(c.SUPABASE_URL + path, o).then(function (r) {
      return r.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (_) { data = txt; }
        if (!r.ok) {
          var msg = (data && (data.msg || data.message || data.error_description || data.error)) || ("HTTP " + r.status);
          throw new Error(msg);
        }
        return data;
      });
    });
  }
  function email(m) {
    m = String(m || "").trim();
    if (m.indexOf("@") !== -1) return m.toLowerCase();
    return m.replace(/[^0-9]/g, "") + "@admin.alfidex.com";
  }
  return {
    on: on,
    login: function (m, p) {
      return req("/auth/v1/token?grant_type=password", {
        method: "POST",
        body: JSON.stringify({ email: email(m), password: p })
      }, false).then(function (d) {
        if (!d || !d.access_token) throw new Error("Login failed");
        saveSess(d);
        return d;
      });
    },
    logout: function () { localStorage.removeItem(T); },
    loggedIn: function () { var s = sess(); return !!(s && s.access_token); },
    get: function (p, auth) { return req("/rest/v1/" + p, { method: "GET" }, auth); },
    post: function (p, b, auth, prefer) {
      return req("/rest/v1/" + p, {
        method: "POST",
        headers: prefer ? { "Prefer": prefer } : {},
        body: JSON.stringify(b)
      }, auth);
    },
    patch: function (p, b) {
      return req("/rest/v1/" + p, {
        method: "PATCH",
        body: JSON.stringify(b)
      }, true);
    },
    del: function (p) { return req("/rest/v1/" + p, { method: "DELETE" }, true); },
    rpc: function (n, b) {
      return req("/rest/v1/rpc/" + n, {
        method: "POST",
        body: JSON.stringify(b || {})
      }, true);
    },
    upload: function (file) {
      var name = Date.now() + "_" + String(file.name || "img").replace(/[^a-zA-Z0-9._-]/g, "_");
      return fetch(c.SUPABASE_URL + "/storage/v1/object/products/" + name, {
        method: "POST",
        headers: {
          "apikey": c.SUPABASE_ANON_KEY,
          "Authorization": "Bearer " + ((sess() && sess().access_token) || c.SUPABASE_ANON_KEY),
          "Content-Type": file.type || "application/octet-stream"
        },
        body: file
      }).then(function (r) {
        if (!r.ok) throw new Error("Upload failed");
        return c.SUPABASE_URL + "/storage/v1/object/public/products/" + name;
      });
    }
  };
})();
                                           
