!(function (a) {
    a.fn.customGoogleTranslate = function (t) {
        var n = a.extend({ defaultLanguage: "en", buttonClass: "gt-btn", wrapperClass: "gt-wrapper" }, t);
        return this.each(function () {
            var t = a(this);
            t.addClass(n.wrapperClass), t.find("[data-lang]").not("option").addClass(n.buttonClass);
            var e = [];
            t.find("[data-lang]").each(function () {
                var t = a(this).attr("data-lang");
                t && e.push(t);
            }),
                t.find("select option").each(function () {
                    var t = a(this).attr("data-lang") || a(this).val();
                    t && e.push(t);
                }),
                (e = [...new Set(e)]),
                t.append('\n                <div id="google_translate_element"></div>\n            '),
                (window.googleTranslateElementInit = function () {
                    new google.translate.TranslateElement(
                        { pageLanguage: n.defaultLanguage, includedLanguages: e.join(","), autoDisplay: !1 },
                        "google_translate_element"
                    );
                }),
                a("#google-translate-script").length ||
                    a("body").append(
                        '\n                    <script\n                        id="google-translate-script"\n                        src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit">\n                    </script>\n                '
                    ),
                a(document).on("click", "." + n.buttonClass, function () {
                    var t = a(this).attr("data-lang"),
                        n = setInterval(function () {
                            var a = document.querySelector(".goog-te-combo");
                            a && ((a.value = t), a.dispatchEvent(new Event("change")), clearInterval(n));
                        }, 300);
                });
            t.on("change", "select", function () {
                var t = a(this).find("option:selected").attr("data-lang") || a(this).val(),
                        n = setInterval(function () {
                            var a = document.querySelector(".goog-te-combo");
                            a && ((a.value = t), a.dispatchEvent(new Event("change")), clearInterval(n));
                        }, 300);
            });
        });
    };
})(jQuery);
const dwt = setInterval(function () {
    if ($(".goog-gt-tt")[0]) {
        $(".goog-gt-tt").css("display : none");
    }
}, 1000);
setTimeout(() => {
    clearInterval(dwt);
}, 5000);
