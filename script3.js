// Show/hide the action icons inside each product card reliably.
function initSideIcons() {
    document.querySelectorAll('.first').forEach(function(product) {
        // find the side icon container inside the product card
        const sideIcons = product.querySelector('.side_icon');
        if (!sideIcons) return; // nothing to do

        // ensure the element starts hidden
        if (!sideIcons.classList.contains('hidden')) sideIcons.classList.add('hidden');

        // ensure the product card establishes a positioning context so the absolutely
        // positioned .side_icon is placed relative to the card (fixes first card issue)
        const prodStyle = window.getComputedStyle(product);
        if (prodStyle.position === 'static' || !prodStyle.position) {
            product.style.position = 'relative';
        }

        // use pointer events and safe classList toggles
        product.addEventListener('pointerenter', function() {
            sideIcons.classList.remove('hidden');
        });
        product.addEventListener('pointerleave', function() {
            sideIcons.classList.add('hidden');
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSideIcons);
} else {
    initSideIcons();
}
let prev_imgs = ["./images/products/jacket-3.jpg", "./images/products/shirt-1.jpg", "./images/products/jacket-5.jpg", "./images/products/clothes-3.jpg", "./images/products/shoe-2.jpg", "./images/products/watch-3.jpg", "./images/products/watch-1.jpg", "./images/products/party-wear-2.jpg", "./images/products/jacket-1.jpg", "./images/products/sports-2.jpg", "./images/products/shoe-1.jpg", "./images/products/shorts-2.jpg"];

let new_imgs = ["./images/products/jacket-4.jpg", "./images/products/shirt-2.jpg", "./images/products/jacket-6.jpg", "./images/products/clothes-4.jpg", "./images/products/shoe_1.jpg", "./images/products/watch-4.jpg", "./images/products/watch-2.jpg", "./images/products/party-wear-1.jpg", "./images/products/jacket-2.jpg", "./images/products/sports-4.jpg", "./images/products/shoe-1_1.jpg", "./images/products/shorts-1.jpg"];

function img_hover(number) {
    const imgs = document.querySelectorAll(".first img");
    const first = imgs[number];
    if (!first) return;
    if (new_imgs[number]) first.src = new_imgs[number];

}

function img_back(number) {
    const imgs = document.querySelectorAll(".first img");
    const first = imgs[number];
    if (!first) return;
    if (prev_imgs[number]) first.src = prev_imgs[number];

}
// No global side_icon manipulations required here; per-card handlers manage visibility.
//side_articles_fixation-----------------------------------------------------