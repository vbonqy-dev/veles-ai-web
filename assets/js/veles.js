(function () {
    var faq = document.querySelector("[data-faq]");
    if (faq) {
        faq.querySelectorAll("details").forEach(function (d) {
            var body = d.querySelector(".faq-body");
            if (!body) return;

            function collapse(el, then) {
                var b = el.querySelector(".faq-body");
                if (!b) {
                    el.open = false;
                    if (then) then();
                    return;
                }
                if (b.style.height === "auto" || !b.style.height) {
                    b.style.height = b.scrollHeight + "px";
                }
                b.offsetHeight;
                b.style.height = "0px";
                b.style.opacity = "0";
                var onEnd = function (ev) {
                    if (ev.propertyName !== "height") return;
                    b.removeEventListener("transitionend", onEnd);
                    el.open = false;
                    if (then) then();
                };
                b.addEventListener("transitionend", onEnd);
            }

            function expand(el) {
                var b = el.querySelector(".faq-body");
                el.open = true;
                b.style.height = "0px";
                b.style.opacity = "0";
                b.offsetHeight;
                b.style.height = b.scrollHeight + "px";
                b.style.opacity = "1";
                var onEnd = function (ev) {
                    if (ev.propertyName !== "height") return;
                    b.removeEventListener("transitionend", onEnd);
                    if (el.open) b.style.height = "auto";
                };
                b.addEventListener("transitionend", onEnd);
            }

            d.querySelector("summary").addEventListener("click", function (e) {
                e.preventDefault();
                if (d.open) {
                    collapse(d);
                    return;
                }
                var openOnes = Array.prototype.filter.call(
                    faq.querySelectorAll("details"),
                    function (x) { return x.open && x !== d; }
                );
                if (!openOnes.length) {
                    expand(d);
                    return;
                }
                var left = openOnes.length;
                openOnes.forEach(function (other) {
                    collapse(other, function () {
                        left -= 1;
                        if (left === 0) expand(d);
                    });
                });
            });
        });
    }

})();
