"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [856], {
        4080: (e, r, t) => {
            t.d(r, {
                A: () => h
            });
            var a = t(5155),
                o = t(2115),
                d = t(6046),
                l = t(3878),
                n = t(5739),
                s = t(3518);
            let i = (0, s.A)("Download", [
                ["path", {
                    d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
                    key: "ih7n3h"
                }],
                ["polyline", {
                    points: "7 10 12 15 17 10",
                    key: "2ggqvy"
                }],
                ["line", {
                    x1: "12",
                    x2: "12",
                    y1: "15",
                    y2: "3",
                    key: "1vk2je"
                }]
            ]);
            var c = t(488);
            let u = (0, s.A)("Upload", [
                    ["path", {
                        d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
                        key: "ih7n3h"
                    }],
                    ["polyline", {
                        points: "17 8 12 3 7 8",
                        key: "t8dd8p"
                    }],
                    ["line", {
                        x1: "12",
                        x2: "12",
                        y1: "3",
                        y2: "15",
                        key: "widbto"
                    }]
                ]),
                m = (0, s.A)("FileText", [
                    ["path", {
                        d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",
                        key: "1nnpy2"
                    }],
                    ["polyline", {
                        points: "14 2 14 8 20 8",
                        key: "1ew0cm"
                    }],
                    ["line", {
                        x1: "16",
                        x2: "8",
                        y1: "13",
                        y2: "13",
                        key: "14keom"
                    }],
                    ["line", {
                        x1: "16",
                        x2: "8",
                        y1: "17",
                        y2: "17",
                        key: "17nazh"
                    }],
                    ["line", {
                        x1: "10",
                        x2: "8",
                        y1: "9",
                        y2: "9",
                        key: "1a5vjj"
                    }]
                ]),
                x = (0, s.A)("CheckCircle2", [
                    ["path", {
                        d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z",
                        key: "14v8dr"
                    }],
                    ["path", {
                        d: "m9 12 2 2 4-4",
                        key: "dzmm74"
                    }]
                ]);

            function h() {
                (0, d.useRouter)();
                let e = (0, l.c)(),
                    r = (0, o.useRef)(null),
                    t = (0, o.useRef)(null),
                    [s, h] = (0, o.useState)([]),
                    [g, b] = (0, o.useState)(null),
                    [p, y] = (0, o.useState)(!1),
                    [f, v] = (0, o.useState)(""),
                    [k, j] = (0, o.useState)(!1),
                    [w, N] = (0, o.useState)("bw"),
                    [C, F] = (0, o.useState)("5in1"),
                    [S, D] = (0, o.useState)(null),
                    [A, P] = (0, o.useState)(null),
                    [L, M] = (0, o.useState)(!1);
                (0, o.useEffect)(() => {
                    if (!S || k) return;
                    let r = setInterval(async () => {
                        try {
                            let t = await (0, n.v)("".concat("https://api.nationalidconvertor.com/api", "/convert/batches/").concat(S, "/"));
                            if (!t.ok) throw Error(e("upload.batchStatusCheckFailed") || "Failed to check batch status");
                            let a = await t.json();
                            P(a), ("completed" === a.status || "partial" === a.status || "failed" === a.status) && (j(!0), y(!1), clearInterval(r))
                        } catch (t) {
                            v(e("upload.batchStatusCheckFailed") || "Failed to check batch status"), y(!1), clearInterval(r)
                        }
                    }, 3e3);
                    return () => clearInterval(r)
                }, [S, k]);
                let E = async a => {
                        if (a.preventDefault(), 0 === s.length && !g) {
                            v(e("upload.pleaseSelectFiles"));
                            return
                        }
                        y(!0), v(""), j(!1), P(null);
                        try {
                            let a = new FormData;
                            a.append("color_mode", w), a.append("pack_layout", C), g ? a.append("zip_file", g) : s.forEach(e => {
                                a.append("files", e)
                            });
                            let o = await (0, n.v)("".concat("https://api.nationalidconvertor.com/api", "/convert/bulk/"), {
                                method: "POST",
                                body: a
                            });
                            if (!o.ok) {
                                let r = await o.json();
                                throw Error(r.message || e("upload.bulkConversionFailed"))
                            }
                            let d = await o.json();
                            D(d.id), P(d), h([]), b(null), r.current && (r.current.value = ""), t.current && (t.current.value = "")
                        } catch (r) {
                            v(r instanceof Error ? r.message : e("upload.bulkConversionFailed")), y(!1)
                        }
                    },
                    _ = async () => {
                        if (null == A ? void 0 : A.download_url) try {
                            M(!0);
                            let e = await (0, n.v)(A.download_url);
                            if (!e.ok) throw Error("Download failed");
                            let r = await e.blob(),
                                t = window.URL.createObjectURL(r),
                                a = document.createElement("a");
                            a.href = t, a.download = "batch_".concat(S, "_output.zip"), document.body.appendChild(a), a.click(), document.body.removeChild(a), window.URL.revokeObjectURL(t)
                        } catch (e) {
                            v("Failed to download files")
                        } finally {
                            M(!1)
                        }
                    };
                if (k && A) return (0, a.jsxs)("div", {
                    className: "bg-card rounded-lg shadow-lg p-8 border border-border",
                    children: [(0, a.jsx)("h2", {
                        className: "text-3xl font-bold text-foreground mb-6 text-center",
                        children: "Batch Conversion Complete!"
                    }), (0, a.jsx)("div", {
                        className: "bg-secondary rounded-lg p-6 mb-6 border border-border",
                        children: (0, a.jsxs)("div", {
                            className: "grid grid-cols-3 gap-4 text-center",
                            children: [(0, a.jsxs)("div", {
                                children: [(0, a.jsx)("div", {
                                    className: "text-3xl font-bold text-primary",
                                    children: A.total_files
                                }), (0, a.jsx)("div", {
                                    className: "text-sm text-muted-foreground",
                                    children: "Total Files"
                                })]
                            }), (0, a.jsxs)("div", {
                                children: [(0, a.jsx)("div", {
                                    className: "text-3xl font-bold text-green-600 dark:text-green-400",
                                    children: A.successful_conversions
                                }), (0, a.jsx)("div", {
                                    className: "text-sm text-muted-foreground",
                                    children: "Successful"
                                })]
                            }), (0, a.jsxs)("div", {
                                children: [(0, a.jsx)("div", {
                                    className: "text-3xl font-bold text-red-600 dark:text-red-400",
                                    children: A.failed_conversions
                                }), (0, a.jsx)("div", {
                                    className: "text-sm text-muted-foreground",
                                    children: "Failed"
                                })]
                            })]
                        })
                    }), A.error_details && A.error_details.length > 0 && (0, a.jsxs)("div", {
                        className: "bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6",
                        children: [(0, a.jsx)("h3", {
                            className: "font-semibold text-destructive mb-2",
                            children: "Failed Files:"
                        }), (0, a.jsx)("ul", {
                            className: "space-y-1 text-sm text-destructive",
                            children: A.error_details.map((e, r) => (0, a.jsxs)("li", {
                                children: [e.file, ": ", e.error]
                            }, r))
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "flex items-center justify-center gap-4",
                        children: [(0, a.jsx)("button", {
                            onClick: () => {
                                j(!1), h([]), b(null), D(null), P(null), y(!1), N("bw"), F("5in1"), r.current && (r.current.value = ""), t.current && (t.current.value = "")
                            },
                            className: "px-6 py-3 bg-secondary hover:bg-accent text-foreground rounded-lg font-semibold transition",
                            children: "Convert More Files"
                        }), A.download_url && (0, a.jsx)("button", {
                            type: "button",
                            onClick: _,
                            disabled: L,
                            className: "flex-1 max-w-md py-3 px-6 rounded-lg font-semibold flex items-center justify-center gap-2 transition\n                ".concat(L ? "bg-secondary cursor-not-allowed text-muted-foreground" : "bg-blue-600 dark:bg-primary hover:bg-blue-700 dark:hover:opacity-90 text-white dark:text-primary-foreground", "\n              "),
                            children: L ? "Downloading..." : (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)(i, {
                                    className: "w-5 h-5"
                                }), "Download All Files (.zip)"]
                            })
                        })]
                    })]
                });
                if (p && !k) {
                    var R, z;
                    let e = null !== (R = null == A ? void 0 : A.processed_files) && void 0 !== R ? R : 0,
                        r = null !== (z = null == A ? void 0 : A.total_files) && void 0 !== z ? z : s.length || 0,
                        t = r > 0 ? Math.round(e / r * 100) : 0;
                    return (0, a.jsxs)("div", {
                        className: "bg-card rounded-lg shadow-lg p-12 border border-border",
                        children: [(0, a.jsx)("h2", {
                            className: "text-2xl font-bold text-foreground mb-6 text-center",
                            children: "Processing Batch Conversion..."
                        }), (0, a.jsxs)("div", {
                            className: "flex flex-col items-center gap-4 w-full max-w-xl mx-auto",
                            children: [(0, a.jsxs)("div", {
                                className: "w-full",
                                children: [(0, a.jsxs)("div", {
                                    className: "flex justify-between text-sm text-muted-foreground mb-1",
                                    children: [(0, a.jsx)("span", {
                                        children: "Progress"
                                    }), r > 0 && (0, a.jsxs)("span", {
                                        children: [e, " / ", r, " files"]
                                    })]
                                }), (0, a.jsx)("div", {
                                    className: "w-full bg-secondary rounded-full h-2",
                                    children: (0, a.jsx)("div", {
                                        className: "bg-primary h-2 rounded-full transition-all",
                                        style: {
                                            width: "".concat(t, "%")
                                        }
                                    })
                                })]
                            }), r > 0 ? (0, a.jsxs)("p", {
                                className: "text-center text-muted-foreground",
                                children: ["Currently processing file", " ", (0, a.jsxs)("span", {
                                    className: "font-semibold text-foreground",
                                    children: [Math.min(e + 1, r), " / ", r]
                                }), "..."]
                            }) : (0, a.jsx)("p", {
                                className: "text-center text-muted-foreground",
                                children: "Preparing your files for conversion..."
                            }), (0, a.jsx)(c.A, {
                                className: "w-10 h-10 animate-spin text-primary mt-2"
                            })]
                        })]
                    })
                }
                return (0, a.jsxs)("div", {
                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                    children: [(0, a.jsx)("div", {
                        className: "bg-blue-50 dark:bg-secondary border border-blue-200 dark:border-border rounded-lg p-4 mb-6",
                        children: (0, a.jsxs)("p", {
                            className: "text-sm text-blue-900 dark:text-foreground",
                            children: [(0, a.jsxs)("strong", {
                                children: [e("upload.bulkUpload"), ":"]
                            }), " ", e("upload.bulkUploadDesc")]
                        })
                    }), (0, a.jsxs)("form", {
                        onSubmit: E,
                        className: "space-y-4",
                        children: [(0, a.jsxs)("div", {
                            className: "grid md:grid-cols-2 gap-4",
                            children: [(0, a.jsxs)("div", {
                                onClick: () => {
                                    var e;
                                    return null === (e = r.current) || void 0 === e ? void 0 : e.click()
                                },
                                className: "border-2 border-dashed border-gray-300 dark:border-primary rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-secondary transition",
                                children: [(0, a.jsx)("input", {
                                    ref: r,
                                    type: "file",
                                    accept: ".pdf",
                                    multiple: !0,
                                    onChange: r => {
                                        let t = Array.from(r.target.files || []),
                                            a = t.filter(e => "application/pdf" === e.type);
                                        if (a.length !== t.length) {
                                            v(e("upload.onlyPdfFiles"));
                                            return
                                        }
                                        if (a.length > 10) {
                                            v(e("upload.maxFiles"));
                                            return
                                        }
                                        if (a.reduce((e, r) => e + r.size, 0) > 0x3200000) {
                                            v(e("upload.totalSizeExceeds")), h([]);
                                            return
                                        }
                                        h(a), b(null), v("")
                                    },
                                    className: "hidden"
                                }), (0, a.jsx)(u, {
                                    className: "w-8 h-8 mx-auto mb-2 text-gray-900 dark:text-primary"
                                }), (0, a.jsx)("p", {
                                    className: "font-medium mb-1 text-foreground",
                                    children: e("upload.selectFiles")
                                }), (0, a.jsx)("p", {
                                    className: "text-sm text-muted-foreground",
                                    children: e("upload.upTo10Files")
                                }), s.length > 0 && (0, a.jsxs)("div", {
                                    className: "mt-3 text-sm text-green-600 dark:text-green-400 font-semibold",
                                    children: [s.length, " ", e("upload.filesSelected")]
                                })]
                            }), (0, a.jsxs)("div", {
                                onClick: () => {
                                    var e;
                                    return null === (e = t.current) || void 0 === e ? void 0 : e.click()
                                },
                                className: "border-2 border-dashed border-gray-300 dark:border-primary rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-secondary transition",
                                children: [(0, a.jsx)("input", {
                                    ref: t,
                                    type: "file",
                                    accept: ".zip",
                                    onChange: r => {
                                        var t;
                                        let a = null === (t = r.target.files) || void 0 === t ? void 0 : t[0];
                                        if (!a || !a.name.toLowerCase().endsWith(".zip")) {
                                            v(e("upload.invalidZip"));
                                            return
                                        }
                                        if (a.size > 0x3200000) {
                                            v(e("upload.zipSizeExceeds")), b(null);
                                            return
                                        }
                                        b(a), h([]), v("")
                                    },
                                    className: "hidden"
                                }), (0, a.jsx)(m, {
                                    className: "w-8 h-8 mx-auto mb-2 text-primary"
                                }), (0, a.jsx)("p", {
                                    className: "font-medium mb-1 text-foreground",
                                    children: e("upload.selectZipFile")
                                }), (0, a.jsx)("p", {
                                    className: "text-sm text-muted-foreground",
                                    children: e("upload.containingPdfs")
                                }), g && (0, a.jsx)("div", {
                                    className: "mt-3 text-sm text-green-600 dark:text-green-400 font-semibold",
                                    children: g.name
                                })]
                            })]
                        }), s.length > 0 && (0, a.jsxs)("div", {
                            className: "bg-secondary rounded-lg p-4 max-h-40 overflow-y-auto border border-border",
                            children: [(0, a.jsx)("h4", {
                                className: "font-semibold text-sm mb-2 text-foreground",
                                children: e("upload.selectedFiles")
                            }), (0, a.jsx)("ul", {
                                className: "space-y-1",
                                children: s.map((e, r) => (0, a.jsxs)("li", {
                                    className: "text-sm text-foreground flex items-center gap-2",
                                    children: [(0, a.jsx)(x, {
                                        className: "w-4 h-4 text-green-600 dark:text-green-400"
                                    }), e.name]
                                }, r))
                            })]
                        }), (0, a.jsxs)("div", {
                            className: "bg-secondary rounded-lg p-4 border border-border",
                            children: [(0, a.jsx)("label", {
                                className: "block text-sm font-semibold text-foreground mb-2",
                                children: "Pack layout (A4)"
                            }), (0, a.jsxs)("div", {
                                className: "grid grid-cols-3 gap-3",
                                children: [(0, a.jsx)("button", {
                                    type: "button",
                                    onClick: () => F("5in1"),
                                    className: "py-2.5 px-3 rounded-lg border-2 transition font-medium text-sm ".concat("5in1" === C ? "border-gray-300 bg-black text-white dark:border-primary dark:bg-primary dark:text-primary-foreground hover:bg-gray-900 dark:hover:opacity-90" : "border-gray-300 bg-gray-200 text-gray-700 dark:border-border dark:bg-card dark:text-foreground hover:bg-gray-300 dark:hover:bg-accent"),
                                    children: "5 in 1 (default)"
                                }), (0, a.jsx)("button", {
                                    type: "button",
                                    onClick: () => F("4in1"),
                                    className: "py-2.5 px-3 rounded-lg border-2 transition font-medium text-sm ".concat("4in1" === C ? "border-gray-300 bg-black text-white dark:border-primary dark:bg-primary dark:text-primary-foreground hover:bg-gray-900 dark:hover:opacity-90" : "border-gray-300 bg-gray-200 text-gray-700 dark:border-border dark:bg-card dark:text-foreground hover:bg-gray-300 dark:hover:bg-accent"),
                                    children: "4 in 1"
                                }), (0, a.jsx)("button", {
                                    type: "button",
                                    onClick: () => F("none"),
                                    className: "py-2.5 px-3 rounded-lg border-2 transition font-medium text-sm ".concat("none" === C ? "border-gray-300 bg-black text-white dark:border-primary dark:bg-primary dark:text-primary-foreground hover:bg-gray-900 dark:hover:opacity-90" : "border-gray-300 bg-gray-200 text-gray-700 dark:border-border dark:bg-card dark:text-foreground hover:bg-gray-300 dark:hover:bg-accent"),
                                    children: "None"
                                })]
                            }), (0, a.jsx)("p", {
                                className: "text-xs text-muted-foreground mt-2",
                                children: "If you choose 5-in-1 or 4-in-1, an additional A4 packed image(s) will be included in the ZIP."
                            })]
                        }), (0, a.jsxs)("div", {
                            className: "bg-secondary rounded-lg p-4 border border-border",
                            children: [(0, a.jsx)("label", {
                                className: "block text-sm font-semibold text-foreground mb-2",
                                children: e("upload.outputColorMode")
                            }), (0, a.jsxs)("div", {
                                className: "flex gap-3",
                                children: [(0, a.jsx)("button", {
                                    type: "button",
                                    onClick: () => N("color"),
                                    className: "flex-1 py-2.5 px-3 rounded-lg border-2 transition font-medium text-sm ".concat("color" === w ? "border-gray-300 bg-black text-white dark:border-primary dark:bg-primary dark:text-primary-foreground hover:bg-gray-900 dark:hover:opacity-90" : "border-gray-300 bg-gray-200 text-gray-700 dark:border-border dark:bg-card dark:text-foreground hover:bg-gray-300 dark:hover:bg-accent"),
                                    children: (0, a.jsxs)("div", {
                                        className: "flex items-center justify-center gap-2",
                                        children: [(0, a.jsx)("div", {
                                            className: "w-3.5 h-3.5 rounded-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500"
                                        }), e("upload.colorPhoto")]
                                    })
                                }), (0, a.jsx)("button", {
                                    type: "button",
                                    onClick: () => N("bw"),
                                    className: "flex-1 py-2.5 px-3 rounded-lg border-2 transition font-medium text-sm ".concat("bw" === w ? "border-gray-300 bg-black text-white dark:border-primary dark:bg-primary dark:text-primary-foreground hover:bg-gray-900 dark:hover:opacity-90" : "border-gray-300 bg-gray-200 text-gray-700 dark:border-border dark:bg-card dark:text-foreground hover:bg-gray-300 dark:hover:bg-accent"),
                                    children: (0, a.jsxs)("div", {
                                        className: "flex items-center justify-center gap-2",
                                        children: [(0, a.jsx)("div", {
                                            className: "w-3.5 h-3.5 rounded-full bg-gradient-to-r from-gray-800 to-gray-400"
                                        }), e("upload.blackWhitePhoto")]
                                    })
                                })]
                            })]
                        }), f && (0, a.jsx)("div", {
                            className: "bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg",
                            children: f
                        }), (0, a.jsx)("button", {
                            type: "submit",
                            disabled: 0 === s.length && !g || p,
                            className: "w-full bg-black dark:bg-primary text-white dark:text-primary-foreground py-3 rounded-lg font-medium hover:bg-gray-900 dark:hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2",
                            children: p ? (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)(c.A, {
                                    className: "w-5 h-5 animate-spin"
                                }), e("upload.processingBatch")]
                            }) : (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)(u, {
                                    className: "w-5 h-5"
                                }), e("upload.convertAllFiles")]
                            })
                        })]
                    })]
                })
            }
        },
        9873: (e, r, t) => {
            t.d(r, {
                A: () => c
            });
            var a = t(5155),
                o = t(2115),
                d = t(6046),
                l = t(3878),
                n = t(5739),
                s = t(488);
            let i = "https://api.nationalidconvertor.com".replace(/\/+$/, "");

            function c() {
                let e = (0, d.useRouter)(),
                    r = (0, l.c)();
                async function t(e) {
                    if (!e) return r("upload.pleaseSelectFile");
                    if (0 === e.size) return r("upload.fileEmpty");
                    if (e.size > 0xa00000) return r("upload.fileTooLarge");
                    if (e.type && "application/pdf" !== e.type) return r("upload.onlyPdfAllowed");
                    try {
                        let t = e.slice(0, 5),
                            a = await t.arrayBuffer();
                        if (!new TextDecoder("utf-8").decode(a).startsWith("%PDF-")) return r("upload.invalidPdf")
                    } catch (e) {
                        return r("upload.unableToReadFile")
                    }
                    return null
                }
                let c = (0, o.useRef)(null),
                    [u, m] = (0, o.useState)(null),
                    [x, h] = (0, o.useState)(!1),
                    [g, b] = (0, o.useState)(""),
                    [p, y] = (0, o.useState)(!1),
                    [f, v] = (0, o.useState)(""),
                    [k, j] = (0, o.useState)(0),
                    [w, N] = (0, o.useState)(null),
                    [C, F] = (0, o.useState)(!1),
                    [S, D] = (0, o.useState)("bw"),
                    [A, P] = (0, o.useState)(!0),
                    [L, M] = (0, o.useState)(""),
                    [E, _] = (0, o.useState)("");
                (0, o.useEffect)(() => {
                    if (!w || p) return;
                    let e = setInterval(async () => {
                        try {
                            let t = await (0, n.v)("".concat("https://api.nationalidconvertor.com/api", "/convert/").concat(w, "/"));
                            if (!t.ok) throw Error(r("upload.statusCheckFailed") || "Failed to check status");
                            let a = await t.json();
                            if ("completed" === a.status) {
                                v(a.file_name.replace(".pdf", "_converted.jpeg")), P(a.has_download_access), M(a.preview_url);
                                let r = (100 - k) / 20,
                                    t = 0,
                                    o = setInterval(() => {
                                        t++, j(Math.min(k + r * t, 100)), t >= 20 && (clearInterval(o), setTimeout(() => {
                                            y(!0), h(!1)
                                        }, 300))
                                    }, 50);
                                clearInterval(e)
                            } else "failed" === a.status ? (b(r("upload.conversionFailed")), h(!1), clearInterval(e)) : "processing" === a.status && j(e => Math.min(e + 5, 90))
                        } catch (t) {
                            b(r("upload.statusCheckFailed") || "Failed to check conversion status"), h(!1), clearInterval(e)
                        }
                    }, 2e3);
                    return () => clearInterval(e)
                }, [w, p, k]), (0, o.useEffect)(() => {
                    p && L && !E && (async () => {
                        try {
                            let e = await (0, n.v)(function(e) {
                                if (!e) return "";
                                if (e.startsWith("http://") || e.startsWith("https://")) return e;
                                let r = e.startsWith("/") ? e : "/".concat(e);
                                return "".concat(i).concat(r)
                            }(L));
                            if (e.ok) {
                                let r = await e.blob(),
                                    t = window.URL.createObjectURL(r);
                                _(t)
                            }
                        } catch (e) {}
                    })()
                }, [p, L, E]);
                let R = async e => {
                        if (!e) {
                            m(null), b(r("upload.pleaseSelectFile"));
                            return
                        }
                        let a = await t(e);
                        if (a) {
                            b(a), m(null), c.current && (c.current.value = "");
                            return
                        }
                        m(e), b("")
                    },
                    z = async e => {
                        if (e.preventDefault(), !u) {
                            b(r("upload.pleaseSelectFile"));
                            return
                        }
                        h(!0), b(""), y(!1), j(0);
                        try {
                            let e = new FormData;
                            e.append("file", u), e.append("color_mode", S);
                            let r = await (0, n.v)("".concat("https://api.nationalidconvertor.com/api", "/convert/"), {
                                method: "POST",
                                body: e
                            });
                            if (!r.ok) {
                                let e = await r.json();
                                throw Error(e.message || e.error || "Conversion failed")
                            }
                            let t = await r.json();
                            N(t.id), j(10), m(null), c.current && (c.current.value = "")
                        } catch (e) {
                            b(e instanceof Error ? e.message : "Conversion failed"), h(!1)
                        }
                    },
                    U = async () => {
                        F(!0);
                        try {
                            let e = await (0, n.v)("".concat("https://api.nationalidconvertor.com/api", "/convert/download/").concat(w, "/"));
                            if (!e.ok) throw Error("Download failed");
                            let r = await e.blob(),
                                t = window.URL.createObjectURL(r),
                                a = document.createElement("a");
                            a.href = t, a.download = f, document.body.appendChild(a), a.click(), document.body.removeChild(a), window.URL.revokeObjectURL(t)
                        } catch (e) {
                            b("Failed to download file")
                        } finally {
                            F(!1)
                        }
                    },
                    I = () => {
                        E && window.URL.revokeObjectURL(E), y(!1), v(""), m(null), N(null), j(0), F(!1), D("bw"), P(!0), M(""), _(""), c.current && (c.current.value = "")
                    };
                return p ? (0, a.jsxs)("div", {
                    className: "bg-card rounded-lg shadow-lg p-8 border border-border",
                    children: [(0, a.jsx)("h2", {
                        className: "text-3xl font-bold text-foreground mb-6 text-center",
                        children: A ? "PDF has been converted to JPEG!" : "Front Side Preview"
                    }), E && (0, a.jsxs)("div", {
                        className: "mb-6 flex flex-col items-center",
                        children: [(0, a.jsx)("div", {
                            className: "relative w-full max-w-6xl overflow-hidden rounded-lg shadow-xl",
                            children: (0, a.jsx)("img", {
                                src: E || "/placeholder.svg",
                                alt: "Converted preview",
                                className: "w-full h-auto"
                            })
                        }), !A && (0, a.jsxs)("div", {
                            className: "mt-6 w-full max-w-6xl bg-primary text-primary-foreground py-6 px-8 rounded-lg text-center",
                            children: [(0, a.jsx)("div", {
                                className: "text-2xl font-bold mb-2",
                                children: "\uD83D\uDD12 Back Side Locked"
                            }), (0, a.jsx)("p", {
                                className: "text-lg",
                                children: "Upgrade to view & download complete ID"
                            })]
                        })]
                    }), !E && (0, a.jsx)("div", {
                        className: "mb-6 flex justify-center items-center py-12",
                        children: (0, a.jsx)(s.A, {
                            className: "w-12 h-12 animate-spin text-primary"
                        })
                    }), A ? (0, a.jsxs)("div", {
                        className: "flex items-center justify-center gap-4",
                        children: [(0, a.jsx)("button", {
                            onClick: I,
                            className: "w-16 h-16 bg-secondary hover:bg-accent text-foreground rounded-full flex items-center justify-center transition",
                            "aria-label": "Go back",
                            children: (0, a.jsx)("svg", {
                                className: "w-8 h-8",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24",
                                children: (0, a.jsx)("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: 2,
                                    d: "M10 19l-7-7m0 0l7-7m-7 7h18"
                                })
                            })
                        }), (0, a.jsx)("button", {
                            onClick: U,
                            disabled: C,
                            className: "flex-1 max-w-2xl bg-blue-600 dark:bg-primary hover:bg-blue-700 dark:hover:opacity-90 text-white dark:text-primary-foreground py-6 px-8 rounded-xl font-semibold text-2xl flex items-center justify-center gap-4 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed",
                            children: C ? (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)("div", {
                                    className: "w-10 h-10 border-4 border-white dark:border-primary-foreground border-t-transparent rounded-full animate-spin"
                                }), "Downloading..."]
                            }) : (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)("svg", {
                                    className: "w-10 h-10",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: (0, a.jsx)("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                    })
                                }), "Download JPEG"]
                            })
                        })]
                    }) : (0, a.jsxs)("div", {
                        className: "space-y-4",
                        children: [(0, a.jsxs)("div", {
                            className: "bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-400 dark:border-yellow-600 rounded-xl p-6 text-center",
                            children: [(0, a.jsx)("h3", {
                                className: "text-xl font-bold text-foreground mb-2",
                                children: "You've Used Your Free Conversion!"
                            }), (0, a.jsx)("p", {
                                className: "text-muted-foreground mb-4",
                                children: "This preview shows the front side of your converted ID. Upgrade to a paid plan to download both sides in full high-quality JPEG format."
                            }), (0, a.jsxs)("p", {
                                className: "text-muted-foreground mb-4",
                                children: ["Your conversion has been saved to your", " ", (0, a.jsx)("span", {
                                    className: "font-semibold text-foreground",
                                    children: "History"
                                }), " page. Once your payment is approved, you'll be able to download the complete ID from there."]
                            }), (0, a.jsx)("button", {
                                onClick: () => e.push("/payment"),
                                className: "bg-primary hover:opacity-90 text-primary-foreground py-3 px-8 rounded-lg font-semibold text-lg flex items-center justify-center transition shadow-lg",
                                children: "Upgrade to Download Full Image"
                            })]
                        }), (0, a.jsx)("div", {
                            className: "flex items-center justify-center",
                            children: (0, a.jsx)("button", {
                                onClick: I,
                                className: "w-16 h-16 bg-secondary hover:bg-accent text-foreground rounded-full flex items-center justify-center transition",
                                "aria-label": "Go back",
                                children: (0, a.jsx)("svg", {
                                    className: "w-8 h-8",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: (0, a.jsx)("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: "M10 19l-7-7m0 0l7-7m-7 7h18"
                                    })
                                })
                            })
                        })]
                    })]
                }) : x ? (0, a.jsxs)("div", {
                    className: "bg-card rounded-lg shadow-lg p-12 border border-border",
                    children: [(0, a.jsx)("h2", {
                        className: "text-2xl font-bold text-foreground mb-6 text-center",
                        children: "Converting your PDF..."
                    }), (0, a.jsxs)("div", {
                        className: "space-y-4",
                        children: [(0, a.jsx)("div", {
                            className: "w-full bg-gray-200 dark:bg-secondary rounded-full h-6 overflow-hidden",
                            children: (0, a.jsx)("div", {
                                className: "bg-gray-900 dark:bg-primary h-full transition-all duration-500 ease-out flex items-center justify-center text-white dark:text-primary-foreground text-sm font-semibold",
                                style: {
                                    width: "".concat(k, "%")
                                },
                                children: k > 10 && "".concat(Math.round(k), "%")
                            })
                        }), (0, a.jsxs)("p", {
                            className: "text-center text-muted-foreground",
                            children: [k < 20 && "Uploading your file...", k >= 20 && k < 60 && "Converting PDF to images...", k >= 60 && k < 90 && "Optimizing quality...", k >= 90 && k < 100 && "Almost done...", 100 === k && "Conversion complete!"]
                        })]
                    })]
                }) : (0, a.jsx)("div", {
                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                    children: (0, a.jsxs)("form", {
                        onSubmit: z,
                        className: "space-y-4",
                        children: [(0, a.jsxs)("div", {
                            onDrop: e => {
                                var r, t;
                                e.preventDefault(), R(null !== (t = null === (r = e.dataTransfer.files) || void 0 === r ? void 0 : r[0]) && void 0 !== t ? t : null)
                            },
                            onDragOver: e => e.preventDefault(),
                            className: "border-2 border-dashed border-gray-300 dark:border-primary rounded-lg p-8 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-secondary transition",
                            onClick: () => {
                                var e;
                                return null === (e = c.current) || void 0 === e ? void 0 : e.click()
                            },
                            children: [(0, a.jsx)("input", {
                                ref: c,
                                type: "file",
                                accept: ".pdf",
                                onChange: e => {
                                    var r, t;
                                    R(null !== (t = null === (r = e.target.files) || void 0 === r ? void 0 : r[0]) && void 0 !== t ? t : null)
                                },
                                className: "hidden"
                            }), (0, a.jsx)("div", {
                                className: "text-4xl mb-3",
                                children: "\uD83D\uDCC4"
                            }), (0, a.jsx)("p", {
                                className: "text-lg font-medium mb-1 text-foreground",
                                children: u ? u.name : "Drag and drop your PDF here"
                            }), !u && (0, a.jsx)("p", {
                                className: "text-muted-foreground text-sm",
                                children: "or click to select..."
                            })]
                        }), (0, a.jsxs)("div", {
                            className: "bg-secondary rounded-lg p-4 border border-border",
                            children: [(0, a.jsx)("label", {
                                className: "block text-sm font-semibold text-foreground mb-2",
                                children: "Output Color Mode"
                            }), (0, a.jsxs)("div", {
                                className: "flex gap-3",
                                children: [(0, a.jsx)("button", {
                                    type: "button",
                                    onClick: () => D("color"),
                                    className: "flex-1 py-2.5 px-3 rounded-lg border-2 transition font-medium text-sm ".concat("color" === S ? "border-gray-300 bg-black text-white dark:border-primary dark:bg-primary dark:text-primary-foreground hover:bg-gray-900 dark:hover:opacity-90" : "border-gray-300 bg-gray-200 text-gray-700 dark:border-border dark:bg-card dark:text-foreground hover:bg-gray-300 dark:hover:bg-accent"),
                                    children: (0, a.jsxs)("div", {
                                        className: "flex items-center justify-center gap-2",
                                        children: [(0, a.jsx)("div", {
                                            className: "w-3.5 h-3.5 rounded-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500"
                                        }), "Color Photo"]
                                    })
                                }), (0, a.jsx)("button", {
                                    type: "button",
                                    onClick: () => D("bw"),
                                    className: "flex-1 py-2.5 px-3 rounded-lg border-2 transition font-medium text-sm ".concat("bw" === S ? "border-gray-300 bg-black text-white dark:border-primary dark:bg-primary dark:text-primary-foreground hover:bg-gray-900 dark:hover:opacity-90" : "border-gray-300 bg-gray-200 text-gray-700 dark:border-border dark:bg-card dark:text-foreground hover:bg-gray-300 dark:hover:bg-accent"),
                                    children: (0, a.jsxs)("div", {
                                        className: "flex items-center justify-center gap-2",
                                        children: [(0, a.jsx)("div", {
                                            className: "w-3.5 h-3.5 rounded-full bg-gradient-to-r from-gray-800 to-gray-400"
                                        }), "Black & White"]
                                    })
                                })]
                            })]
                        }), g && (0, a.jsx)("div", {
                            className: "bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg",
                            children: g
                        }), (0, a.jsx)("button", {
                            type: "submit",
                            disabled: !u || x,
                            className: "w-full bg-gray-600 dark:bg-primary text-white dark:text-primary-foreground py-3 rounded-lg font-medium hover:bg-gray-700 dark:hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2",
                            children: x ? (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)(s.A, {
                                    className: "w-5 h-5 animate-spin"
                                }), "Converting..."]
                            }) : "Convert PDF"
                        })]
                    })
                })
            }
        },
        7396: (e, r, t) => {
            t.d(r, {
                default: () => o.a
            });
            var a = t(4839),
                o = t.n(a)
        },
        6046: (e, r, t) => {
            var a = t(6658);
            t.o(a, "notFound") && t.d(r, {
                notFound: function() {
                    return a.notFound
                }
            }), t.o(a, "usePathname") && t.d(r, {
                usePathname: function() {
                    return a.usePathname
                }
            }), t.o(a, "useRouter") && t.d(r, {
                useRouter: function() {
                    return a.useRouter
                }
            }), t.o(a, "useSearchParams") && t.d(r, {
                useSearchParams: function() {
                    return a.useSearchParams
                }
            })
        },
        3518: (e, r, t) => {
            t.d(r, {
                A: () => l
            });
            var a = t(2115),
                o = {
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
            let d = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
            var l = (e, r) => {
                let t = (0, a.forwardRef)((t, l) => {
                    let {
                        color: n = "currentColor",
                        size: s = 24,
                        strokeWidth: i = 2,
                        absoluteStrokeWidth: c,
                        children: u,
                        ...m
                    } = t;
                    return (0, a.createElement)("svg", {
                        ref: l,
                        ...o,
                        width: s,
                        height: s,
                        stroke: n,
                        strokeWidth: c ? 24 * Number(i) / Number(s) : i,
                        className: "lucide lucide-".concat(d(e)),
                        ...m
                    }, [...r.map(e => {
                        let [r, t] = e;
                        return (0, a.createElement)(r, t)
                    }), ...(Array.isArray(u) ? u : [u]) || []])
                });
                return t.displayName = "".concat(e), t
            }
        },
        295: (e, r, t) => {
            t.d(r, {
                A: () => a
            });
            let a = (0, t(3518).A)("Bell", [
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
        488: (e, r, t) => {
            t.d(r, {
                A: () => a
            });
            let a = (0, t(3518).A)("Loader2", [
                ["path", {
                    d: "M21 12a9 9 0 1 1-6.219-8.56",
                    key: "13zald"
                }]
            ])
        },
        8020: (e, r, t) => {
            t.d(r, {
                A: () => a
            });
            let a = (0, t(3518).A)("Monitor", [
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
        391: (e, r, t) => {
            t.d(r, {
                A: () => a
            });
            let a = (0, t(3518).A)("Moon", [
                ["path", {
                    d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
                    key: "a7tn18"
                }]
            ])
        },
        8372: (e, r, t) => {
            t.d(r, {
                A: () => a
            });
            let a = (0, t(3518).A)("Sun", [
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
        6994: (e, r, t) => {
            t.d(r, {
                A: () => a
            });
            let a = (0, t(3518).A)("X", [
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
        3878: (e, r, t) => {
            t.d(r, {
                c: () => d
            });
            var a = t(766);

            function o(e, r) {
                return (...e) => {
                    try {
                        return r(...e)
                    } catch {
                        throw Error(void 0)
                    }
                }
            }
            let d = o(0, a.c3);
            o(0, a.kc)
        },
        3887: (e, r, t) => {
            function a(e) {
                return () => {
                    throw Error(`\`${e}\` is not supported in Client Components.`)
                }
            }

            function o(...e) {
                return a("getRequestConfig")
            }
            t.d(r, {
                M6: () => o
            }), a("getFormatter"), a("getNow"), a("getTimeZone"), a("getMessages"), a("getLocale"), a("getExtracted"), a("getTranslations"), a("setRequestLocale")
        }
    }
]);