(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [450], {
        8160: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 5918)), Promise.resolve().then(r.bind(r, 9474)), Promise.resolve().then(r.bind(r, 2687))
        },
        5918: (e, t, r) => {
            "use strict";
            r.d(t, {
                default: () => o
            });
            var a = r(2115);

            function o() {
                return (0, a.useEffect)(() => {
                    let e = localStorage.getItem("language");
                    e ? ["en", "am", "om", "so", "ti"].includes(e) && (document.cookie = "NEXT_LOCALE=".concat(e, "; path=/; max-age=31536000; SameSite=Lax")) : (localStorage.setItem("language", "en"), document.cookie = "NEXT_LOCALE=en; path=/; max-age=31536000; SameSite=Lax")
                }, []), null
            }
        },
        5739: (e, t, r) => {
            "use strict";
            async function a(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    r = localStorage.getItem("authToken");
                if (!r) throw window.location.href = "/login", Error("No authentication token");
                let a = { ...t.headers,
                        Authorization: "Bearer ".concat(r)
                    },
                    o = await fetch(e, { ...t,
                        headers: a
                    });
                if (401 === o.status) throw localStorage.removeItem("authToken"), localStorage.removeItem("refreshToken"), window.location.href = "/login", Error("Authentication failed");
                return o
            }
            r.d(t, {
                v: () => a
            })
        },
        9474: (e, t, r) => {
            "use strict";
            r.d(t, {
                D: () => l,
                ThemeProvider: () => c
            });
            var a = r(5155),
                o = r(2115),
                n = r(5739);
            let s = (0, o.createContext)(void 0);

            function i() {
                return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
            }

            function c(e) {
                let {
                    children: t
                } = e, [r, c] = (0, o.useState)("system"), [l, u] = (0, o.useState)("light"), [h, m] = (0, o.useState)(!1);
                (0, o.useEffect)(() => {
                    (async () => {
                        try {
                            if (!localStorage.getItem("authToken")) {
                                let e = i();
                                c("system"), u(e), m(!0);
                                return
                            }
                            let e = await (0, n.v)("".concat("https://api.nationalidconvertor.com/api", "/auth/user/"));
                            if (e.ok) {
                                let t = (await e.json()).theme_preference || "system";
                                c(t), "system" === t ? u(i()) : u(t)
                            } else {
                                let e = i();
                                c("system"), u(e)
                            }
                        } catch (t) {
                            let e = i();
                            c("system"), u(e)
                        } finally {
                            m(!0)
                        }
                    })()
                }, []), (0, o.useEffect)(() => {
                    h && ("system" === r ? u(i()) : u(r))
                }, [r, h]), (0, o.useEffect)(() => {
                    if (!h || "system" !== r) return;
                    let e = window.matchMedia("(prefers-color-scheme: dark)");
                    u(e.matches ? "dark" : "light");
                    let t = e => {
                        u(e.matches ? "dark" : "light")
                    };
                    return e.addEventListener ? (e.addEventListener("change", t), () => e.removeEventListener("change", t)) : (e.addListener(t), () => e.removeListener(t))
                }, [r, h]), (0, o.useEffect)(() => {
                    if (!h) return;
                    let e = document.documentElement;
                    "dark" === l ? e.classList.add("dark") : e.classList.remove("dark")
                }, [l, h]);
                let d = o.useCallback(async e => {
                    c(e);
                    try {
                        if (!localStorage.getItem("authToken")) {
                            localStorage.setItem("theme", e);
                            return
                        }(await (0, n.v)("".concat("https://api.nationalidconvertor.com/api", "/auth/user/"), {
                            method: "PATCH",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify({
                                theme_preference: e
                            })
                        })).ok || console.error("Failed to save theme preference")
                    } catch (t) {
                        console.error("Error saving theme preference:", t), localStorage.setItem("theme", e)
                    }
                }, []);
                return h ? (0, a.jsx)(s.Provider, {
                    value: {
                        themePreference: r,
                        resolvedTheme: l,
                        setThemePreference: d
                    },
                    children: t
                }) : (0, a.jsx)(a.Fragment, {
                    children: t
                })
            }

            function l() {
                let e = (0, o.useContext)(s);
                if (void 0 === e) throw Error("useTheme must be used within a ThemeProvider");
                return e
            }
        },
        2687: (e, t, r) => {
            "use strict";
            r.d(t, {
                default: () => n
            });
            var a = r(766),
                o = r(5155);

            function n(e) {
                let {
                    locale: t,
                    ...r
                } = e;
                if (!t) throw Error(void 0);
                return (0, o.jsx)(a.Dk, {
                    locale: t,
                    ...r
                })
            }
        }
    },
    e => {
        var t = t => e(e.s = t);
        e.O(0, [766, 441, 517, 358], () => t(8160)), _N_E = e.O()
    }
]);