(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [577], {
        794: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 4247))
        },
        4247: (e, t, r) => {
            "use strict";
            r.r(t), r.d(t, {
                default: () => m
            });
            var a = r(5155),
                s = r(2115),
                n = r(6046),
                d = r(3878),
                o = r(766),
                l = r(7396),
                i = r(3815);

            function c() {
                let e = (0, n.useRouter)(),
                    t = (0, d.c)(),
                    r = (0, o.Ym)(),
                    c = (0, n.useSearchParams)().get("plan"),
                    [m, u] = (0, s.useState)(null),
                    [x, h] = (0, s.useState)([]),
                    [p, b] = (0, s.useState)(null),
                    [y, g] = (0, s.useState)(""),
                    [f, v] = (0, s.useState)(!1),
                    [j, k] = (0, s.useState)(!0),
                    [N, w] = (0, s.useState)(!0),
                    [A, S] = (0, s.useState)(""),
                    [P, M] = (0, s.useState)(!1),
                    [T, _] = (0, s.useState)("");
                (0, s.useEffect)(() => {
                    let a = localStorage.getItem("authToken");
                    if (!a) {
                        e.push("/".concat(r, "/login"));
                        return
                    }
                    c ? (C(a, c), E(a)) : (S(t("payment.noPlanSelected")), k(!1))
                }, [c, e, r, t]);
                let C = async (e, r) => {
                        try {
                            let a = await fetch("".concat("https://api.nationalidconvertor.com/api", "/payments/plans/"), {
                                headers: {
                                    Authorization: "Bearer ".concat(e)
                                }
                            });
                            if (a.ok) {
                                let e = await a.json(),
                                    s = (Array.isArray(e) ? e : e.results || []).find(e => e.id === Number.parseInt(r));
                                s ? u(s) : S(t("payment.planNotFound"))
                            } else S(t("payment.failedToLoadPlan"))
                        } catch (e) {
                            S(t("payment.failedToLoadPlan"))
                        } finally {
                            k(!1)
                        }
                    },
                    E = async e => {
                        try {
                            let t = await fetch("".concat("https://api.nationalidconvertor.com/api", "/payments/payment-methods/"), {
                                headers: {
                                    Authorization: "Bearer ".concat(e)
                                }
                            });
                            if (t.ok) {
                                let e = await t.json(),
                                    r = Array.isArray(e) ? e : e.results || [];
                                h(r), r.length > 0 && b(r[0].id)
                            }
                        } catch (e) {
                            console.error("Error fetching payment methods:", e)
                        } finally {
                            w(!1)
                        }
                    },
                    R = async a => {
                        var s;
                        if (a.preventDefault(), S(""), _(""), v(!0), !y.trim()) {
                            S(t("payment.enterReference")), v(!1);
                            return
                        }
                        if (!p) {
                            S(t("payment.selectPaymentMethod")), v(!1);
                            return
                        }
                        let n = x.find(e => e.id === p);
                        if ((null == n ? void 0 : null === (s = n.code) || void 0 === s ? void 0 : s.toLowerCase()) === "telebirr") {
                            let e = y.trim();
                            if (/^(?:\+?251|00251)?0?9\d{8}$/.test(e)) {
                                S(t("payment.phoneNumberError")), v(!1);
                                return
                            }
                        }
                        try {
                            let a = localStorage.getItem("authToken"),
                                s = await fetch("".concat("https://api.nationalidconvertor.com/api", "/payments/submit-purchase/"), {
                                    method: "POST",
                                    headers: {
                                        "Content-Type": "application/json",
                                        Authorization: "Bearer ".concat(a)
                                    },
                                    body: JSON.stringify({
                                        plan_id: c,
                                        reference_number: y,
                                        payment_method_id: p
                                    })
                                });
                            if (s.ok) M(!0), setTimeout(() => {
                                e.push("/".concat(r, "/payment/purchase-history"))
                            }, 2e3);
                            else {
                                let e = await s.json();
                                S(e.error || t("payment.failedToSubmit"))
                            }
                        } catch (e) {
                            S(t("payment.failedToSubmit"))
                        } finally {
                            v(!1)
                        }
                    };
                if (j || N) return (0, a.jsxs)("div", {
                    className: "min-h-screen bg-gray-50",
                    children: [(0, a.jsx)(i.A, {}), (0, a.jsxs)("div", {
                        className: "container mx-auto px-4 py-8 text-center",
                        children: [(0, a.jsxs)("div", {
                            className: "animate-pulse",
                            children: [(0, a.jsx)("div", {
                                className: "h-8 bg-gray-300 rounded w-1/4 mx-auto mb-4"
                            }), (0, a.jsx)("div", {
                                className: "h-4 bg-gray-300 rounded w-1/2 mx-auto"
                            })]
                        }), (0, a.jsx)("p", {
                            className: "mt-4 text-gray-600",
                            children: t("payment.loadingCheckout")
                        })]
                    })]
                });
                if (A && !m) return (0, a.jsxs)("div", {
                    className: "min-h-screen bg-background",
                    children: [(0, a.jsx)(i.A, {}), (0, a.jsxs)("div", {
                        className: "container mx-auto px-4 py-8 text-center",
                        children: [(0, a.jsxs)("div", {
                            className: "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-6 py-4 rounded-lg max-w-md mx-auto",
                            children: [(0, a.jsx)("p", {
                                className: "font-semibold mb-2",
                                children: t("common.error")
                            }), (0, a.jsx)("p", {
                                children: A
                            })]
                        }), (0, a.jsx)(l.default, {
                            href: "/".concat(r, "/payment"),
                            className: "inline-block mt-6 text-blue-600 dark:text-primary hover:text-blue-700 dark:hover:opacity-80",
                            children: t("payment.backToPricing")
                        })]
                    })]
                });
                if (P) return (0, a.jsxs)("div", {
                    className: "min-h-screen bg-background",
                    children: [(0, a.jsx)(i.A, {}), (0, a.jsx)("div", {
                        className: "container mx-auto px-4 py-8",
                        children: (0, a.jsxs)("div", {
                            className: "max-w-2xl mx-auto bg-card rounded-lg shadow-lg p-8 text-center border border-border",
                            children: [(0, a.jsx)("div", {
                                className: "text-6xl mb-4",
                                children: "✓"
                            }), (0, a.jsx)("h2", {
                                className: "text-2xl font-bold mb-4 text-green-600 dark:text-green-400",
                                children: t("payment.purchaseSubmitted")
                            }), (0, a.jsx)("p", {
                                className: "text-muted-foreground mb-6",
                                children: t("payment.purchasePending")
                            }), (0, a.jsx)(l.default, {
                                href: "/".concat(r, "/payment/purchase-history"),
                                className: "inline-block bg-gray-600 dark:bg-primary text-white dark:text-primary-foreground px-6 py-3 rounded-lg hover:bg-gray-700 dark:hover:opacity-90 transition",
                                children: t("payment.viewPurchaseHistory")
                            })]
                        })
                    })]
                });
                let z = x.find(e => e.id === p);
                return (0, a.jsxs)("div", {
                    className: "min-h-screen bg-background",
                    children: [(0, a.jsx)(i.A, {}), (0, a.jsx)("main", {
                        className: "container mx-auto px-4 py-8",
                        children: (0, a.jsxs)("div", {
                            className: "max-w-4xl mx-auto",
                            children: [(0, a.jsx)(l.default, {
                                href: "/".concat(r, "/payment"),
                                className: "text-blue-600 dark:text-primary hover:text-blue-700 dark:hover:opacity-80 mb-6 inline-block",
                                children: t("payment.backToPricing")
                            }), (0, a.jsx)("h1", {
                                className: "text-3xl font-bold mb-8 text-foreground",
                                children: t("payment.completePurchase")
                            }), (0, a.jsx)("div", {
                                className: "bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 dark:border-yellow-600 p-4 mb-6",
                                children: (0, a.jsxs)("div", {
                                    className: "flex",
                                    children: [(0, a.jsx)("div", {
                                        className: "flex-shrink-0",
                                        children: (0, a.jsx)("svg", {
                                            className: "h-5 w-5 text-yellow-400",
                                            viewBox: "0 0 20 20",
                                            fill: "currentColor",
                                            children: (0, a.jsx)("path", {
                                                fillRule: "evenodd",
                                                d: "M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",
                                                clipRule: "evenodd"
                                            })
                                        })
                                    }), (0, a.jsx)("div", {
                                        className: "ml-3",
                                        children: (0, a.jsxs)("p", {
                                            className: "text-sm text-yellow-800 dark:text-yellow-200",
                                            children: [(0, a.jsxs)("span", {
                                                className: "font-semibold",
                                                children: [t("payment.important"), ":"]
                                            }), " ", t("payment.importantMessage")]
                                        })
                                    })]
                                })
                            }), (0, a.jsxs)("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                                children: [(0, a.jsxs)("div", {
                                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                                    children: [(0, a.jsx)("h2", {
                                        className: "text-xl font-bold mb-4 text-foreground",
                                        children: t("payment.paymentMethod")
                                    }), (0, a.jsx)("div", {
                                        className: "space-y-3 mb-6",
                                        children: x.map(e => (0, a.jsx)("div", {
                                            onClick: () => b(e.id),
                                            className: "p-4 border-2 rounded-lg cursor-pointer transition ".concat(p === e.id ? "border-blue-600 dark:border-primary bg-blue-50 dark:bg-secondary" : "border-gray-300 dark:border-border hover:border-gray-400 dark:hover:border-primary bg-white dark:bg-card"),
                                            children: (0, a.jsxs)("div", {
                                                className: "flex items-center justify-between",
                                                children: [(0, a.jsxs)("div", {
                                                    children: [(0, a.jsx)("p", {
                                                        className: "font-semibold ".concat(p === e.id ? "text-blue-900 dark:text-foreground" : "text-foreground"),
                                                        children: e.name
                                                    }), e.description && (0, a.jsx)("p", {
                                                        className: "text-sm ".concat(p === e.id ? "text-blue-700 dark:text-muted-foreground" : "text-muted-foreground"),
                                                        children: e.description
                                                    })]
                                                }), (0, a.jsx)("div", {
                                                    className: "w-5 h-5 rounded-full border-2 ".concat(p === e.id ? "border-blue-600 bg-blue-600 dark:border-primary dark:bg-primary" : "border-gray-300 dark:border-border"),
                                                    children: p === e.id && (0, a.jsx)("div", {
                                                        className: "w-full h-full flex items-center justify-center text-white text-xs",
                                                        children: "✓"
                                                    })
                                                })]
                                            })
                                        }, e.id))
                                    }), z && (0, a.jsxs)("div", {
                                        className: "space-y-4 pt-4 border-t",
                                        children: [(0, a.jsx)("h3", {
                                            className: "font-semibold",
                                            children: t("payment.paymentDetails")
                                        }), z.account_number && (0, a.jsxs)("div", {
                                            children: [(0, a.jsx)("p", {
                                                className: "text-sm text-muted-foreground",
                                                children: t("payment.accountNumber")
                                            }), (0, a.jsx)("p", {
                                                className: "font-semibold text-lg text-foreground",
                                                children: z.account_number
                                            })]
                                        }), z.account_name && (0, a.jsxs)("div", {
                                            children: [(0, a.jsx)("p", {
                                                className: "text-sm text-muted-foreground",
                                                children: t("payment.accountName")
                                            }), (0, a.jsx)("p", {
                                                className: "font-semibold text-foreground",
                                                children: z.account_name
                                            })]
                                        }), (0, a.jsxs)("div", {
                                            className: "pt-4 border-t border-border",
                                            children: [(0, a.jsx)("p", {
                                                className: "text-sm text-muted-foreground",
                                                children: t("payment.amountToPay")
                                            }), (0, a.jsxs)("p", {
                                                className: "font-bold text-2xl text-blue-600 dark:text-primary",
                                                children: [null == m ? void 0 : m.price, " ", t("payment.etb")]
                                            })]
                                        })]
                                    })]
                                }), (0, a.jsxs)("div", {
                                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                                    children: [(0, a.jsx)("h2", {
                                        className: "text-xl font-bold mb-4 text-foreground",
                                        children: t("payment.planDetails")
                                    }), (0, a.jsxs)("div", {
                                        className: "mb-6",
                                        children: [(0, a.jsx)("p", {
                                            className: "text-sm text-muted-foreground",
                                            children: t("payment.planType")
                                        }), (0, a.jsx)("p", {
                                            className: "font-semibold text-lg text-foreground",
                                            children: null == m ? void 0 : m.name
                                        }), (0, a.jsx)("p", {
                                            className: "text-sm text-muted-foreground mt-2",
                                            children: t("payment.conversions")
                                        }), (0, a.jsxs)("p", {
                                            className: "font-semibold text-foreground",
                                            children: [null == m ? void 0 : m.conversions_limit, " ", t("payment.conversions")]
                                        })]
                                    }), (0, a.jsxs)("form", {
                                        onSubmit: R,
                                        className: "space-y-4",
                                        children: [(0, a.jsxs)("div", {
                                            children: [(0, a.jsx)("label", {
                                                htmlFor: "reference",
                                                className: "block text-sm font-medium mb-2",
                                                children: t("payment.paymentReference")
                                            }), (0, a.jsx)("input", {
                                                type: "text",
                                                id: "reference",
                                                value: y,
                                                onChange: e => g(e.target.value),
                                                placeholder: t("payment.referencePlaceholder"),
                                                className: "w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent",
                                                required: !0
                                            }), (0, a.jsx)("p", {
                                                className: "text-xs text-muted-foreground mt-1",
                                                children: t("payment.referenceHint")
                                            })]
                                        }), A && (0, a.jsx)("div", {
                                            className: "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg text-sm",
                                            children: A
                                        }), (0, a.jsx)("button", {
                                            type: "submit",
                                            disabled: f,
                                            className: "w-full bg-black dark:bg-primary text-white dark:text-primary-foreground py-3 rounded-lg font-medium hover:bg-gray-900 dark:hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed",
                                            children: f ? t("payment.submitting") : t("payment.confirmPayment")
                                        })]
                                    })]
                                })]
                            }), (null == z ? void 0 : z.instructions) && (0, a.jsxs)("div", {
                                className: "mt-8 bg-secondary border border-border rounded-lg p-6",
                                children: [(0, a.jsx)("h3", {
                                    className: "font-bold mb-2 text-foreground",
                                    children: t("payment.paymentInstructions")
                                }), (0, a.jsx)("div", {
                                    className: "text-sm text-foreground whitespace-pre-line",
                                    children: z.instructions
                                })]
                            })]
                        })
                    })]
                })
            }

            function m() {
                return (0, a.jsx)(s.Suspense, {
                    fallback: (0, a.jsx)("div", {
                        children: "Loading..."
                    }),
                    children: (0, a.jsx)(c, {})
                })
            }
        },
        7396: (e, t, r) => {
            "use strict";
            r.d(t, {
                default: () => s.a
            });
            var a = r(4839),
                s = r.n(a)
        },
        6046: (e, t, r) => {
            "use strict";
            var a = r(6658);
            r.o(a, "notFound") && r.d(t, {
                notFound: function() {
                    return a.notFound
                }
            }), r.o(a, "usePathname") && r.d(t, {
                usePathname: function() {
                    return a.usePathname
                }
            }), r.o(a, "useRouter") && r.d(t, {
                useRouter: function() {
                    return a.useRouter
                }
            }), r.o(a, "useSearchParams") && r.d(t, {
                useSearchParams: function() {
                    return a.useSearchParams
                }
            })
        },
        3518: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => d
            });
            var a = r(2115),
                s = {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: 24,
                    height: 24,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 2,
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                };
            let n = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
            var d = (e, t) => {
                let r = (0, a.forwardRef)((r, d) => {
                    let {
                        color: o = "currentColor",
                        size: l = 24,
                        strokeWidth: i = 2,
                        absoluteStrokeWidth: c,
                        children: m,
                        ...u
                    } = r;
                    return (0, a.createElement)("svg", {
                        ref: d,
                        ...s,
                        width: l,
                        height: l,
                        stroke: o,
                        strokeWidth: c ? 24 * Number(i) / Number(l) : i,
                        className: "lucide lucide-".concat(n(e)),
                        ...u
                    }, [...t.map(e => {
                        let [t, r] = e;
                        return (0, a.createElement)(t, r)
                    }), ...(Array.isArray(m) ? m : [m]) || []])
                });
                return r.displayName = "".concat(e), r
            }
        },
        295: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => a
            });
            let a = (0, r(3518).A)("Bell", [
                ["path", {
                    d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",
                    key: "1qo2s2"
                }],
                ["path", {
                    d: "M10.3 21a1.94 1.94 0 0 0 3.4 0",
                    key: "qgo35s"
                }]
            ])
        },
        8020: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => a
            });
            let a = (0, r(3518).A)("Monitor", [
                ["rect", {
                    width: "20",
                    height: "14",
                    x: "2",
                    y: "3",
                    rx: "2",
                    key: "48i651"
                }],
                ["line", {
                    x1: "8",
                    x2: "16",
                    y1: "21",
                    y2: "21",
                    key: "1svkeh"
                }],
                ["line", {
                    x1: "12",
                    x2: "12",
                    y1: "17",
                    y2: "21",
                    key: "vw1qmm"
                }]
            ])
        },
        391: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => a
            });
            let a = (0, r(3518).A)("Moon", [
                ["path", {
                    d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
                    key: "a7tn18"
                }]
            ])
        },
        8372: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => a
            });
            let a = (0, r(3518).A)("Sun", [
                ["circle", {
                    cx: "12",
                    cy: "12",
                    r: "4",
                    key: "4exip2"
                }],
                ["path", {
                    d: "M12 2v2",
                    key: "tus03m"
                }],
                ["path", {
                    d: "M12 20v2",
                    key: "1lh1kg"
                }],
                ["path", {
                    d: "m4.93 4.93 1.41 1.41",
                    key: "149t6j"
                }],
                ["path", {
                    d: "m17.66 17.66 1.41 1.41",
                    key: "ptbguv"
                }],
                ["path", {
                    d: "M2 12h2",
                    key: "1t8f8n"
                }],
                ["path", {
                    d: "M20 12h2",
                    key: "1q8mjw"
                }],
                ["path", {
                    d: "m6.34 17.66-1.41 1.41",
                    key: "1m8zz5"
                }],
                ["path", {
                    d: "m19.07 4.93-1.41 1.41",
                    key: "1shlcs"
                }]
            ])
        },
        6994: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => a
            });
            let a = (0, r(3518).A)("X", [
                ["path", {
                    d: "M18 6 6 18",
                    key: "1bl5f8"
                }],
                ["path", {
                    d: "m6 6 12 12",
                    key: "d8bk6v"
                }]
            ])
        },
        3878: (e, t, r) => {
            "use strict";
            r.d(t, {
                c: () => n
            });
            var a = r(766);

            function s(e, t) {
                return (...e) => {
                    try {
                        return t(...e)
                    } catch {
                        throw Error(void 0)
                    }
                }
            }
            let n = s(0, a.c3);
            s(0, a.kc)
        },
        3887: (e, t, r) => {
            "use strict";

            function a(e) {
                return () => {
                    throw Error(`\`${e}\` is not supported in Client Components.`)
                }
            }

            function s(...e) {
                return a("getRequestConfig")
            }
            r.d(t, {
                M6: () => s
            }), a("getFormatter"), a("getNow"), a("getTimeZone"), a("getMessages"), a("getLocale"), a("getExtracted"), a("getTranslations"), a("setRequestLocale")
        }
    },
    e => {
        var t = t => e(e.s = t);
        e.O(0, [839, 766, 815, 441, 517, 358], () => t(794)), _N_E = e.O()
    }
]);