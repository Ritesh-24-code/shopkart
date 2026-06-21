window.addEventListener("DOMContentLoaded", function() {
    //   array.forEach(element => {

    //   });
    //   // names--------------names----------------
    // categories ___ --------------hover-----

    // Navbar elements
    const categories = document.querySelector(".navbar .categories");
    const categoriesHover = document.querySelector(".all_fours");

    // Utility helpers to show/hide panels safely
    function showPanel(panel) {
        if (!panel) return;
        panel.classList.remove('hidden');
        panel.classList.remove('opacity-0');
        panel.classList.add('opacity-100');
    }

    function hidePanel(panel) {
        if (!panel) return;
        panel.classList.add('hidden');
        panel.classList.add('opacity-0');
        panel.classList.remove('opacity-100');
    }

    // Keep categories hover behavior (categories -> all_fours)
    if (categories && categoriesHover) {
        const enter = () => showPanel(categoriesHover);
        const leave = () => hidePanel(categoriesHover);
        categories.addEventListener('pointerenter', enter);
        categoriesHover.addEventListener('pointerenter', enter);
        categories.addEventListener('pointerleave', leave);
        categoriesHover.addEventListener('pointerleave', leave);
    }

    // Generic mapping for navbar items -> their hover panels
    const navMappings = [
        { trigger: '.navbar .mens', panel: '.mens_hover' },
        { trigger: '.navbar .womens', panel: '.womens_hover' },
        { trigger: '.navbar .kids', panel: '.kids_hover' },
        { trigger: '.navbar .perfume', panel: '.perfume_hover' },
        { trigger: '.navbar .blog', panel: '.blog_hover' },
        { trigger: '.navbar .specials', panel: '.specials_hover' },
    ];

    navMappings.forEach(({ trigger, panel }) => {
        const btn = document.querySelector(trigger);
        const pnl = document.querySelector(panel);
        if (!btn || !pnl) return;

        // show when pointer enters either the button or panel
        const onEnter = () => showPanel(pnl);
        const onLeave = () => hidePanel(pnl);

        btn.addEventListener('pointerenter', onEnter);
        pnl.addEventListener('pointerenter', onEnter);
        btn.addEventListener('pointerleave', onLeave);
        pnl.addEventListener('pointerleave', onLeave);
    });

});