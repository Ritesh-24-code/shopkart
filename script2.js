console.log('script2.js: loaded');

document.addEventListener('DOMContentLoaded', function() {
    console.log('script2.js: DOMContentLoaded');
    // ----------------------------------clothes---------------------------------------------------
    const clothes = document.querySelector('.side_articles .article_1_clothes');
    const clothes_info = document.querySelector('.article_1_clothes_info');
    const hr = document.querySelector('.hr_ji');
    const plus = document.querySelector('.clo_plus');
    if (clothes && clothes_info && hr && plus) {
        clothes.addEventListener('click', function() {
            console.log('script2.js: clothes clicked');
            clothes_info.classList.toggle('hidden');
            hr.classList.toggle('hidden');
            // toggle the + / - indicator
            plus.innerHTML = clothes_info.classList.contains('hidden') ? '+' : '-';
        });
        console.log('script2.js: attached clothes handler');
    }
    //----------------------------------------- footwear section----------------------------
    const footwear = document.querySelector('.side_articles .article_2_Footwear');
    const footwear_info = document.querySelector('.article_2_footwear_info');
    const hr_footwear = document.querySelector('.hr_footwear');
    const plus_footwear = document.querySelector('.footwear_plus');
    if (footwear && footwear_info && hr_footwear && plus_footwear) {
        footwear.addEventListener('click', function() {
            console.log('script2.js: footwear clicked');
            footwear_info.classList.toggle('hidden');
            hr_footwear.classList.toggle('hidden');
            plus_footwear.innerHTML = footwear_info.classList.contains('hidden') ? '+' : '-';
        });
        console.log('script2.js: attached footwear handler');
    }
    //----------------------------------------- jewelry section----------------------------
    const jewelry = document.querySelector('.side_articles .article_3_jewelry');
    const jewelry_info = document.querySelector('.article_3_jewelry_info');
    const hr_jewelry = document.querySelector('.hr_jewelry');
    const plus_jewelry = document.querySelector('.jewelry_plus');
    if (jewelry && jewelry_info && hr_jewelry && plus_jewelry) {
        jewelry.addEventListener('click', function() {
            console.log('script2.js: jewelry clicked');
            jewelry_info.classList.toggle('hidden');
            hr_jewelry.classList.toggle('hidden');
            plus_jewelry.innerHTML = jewelry_info.classList.contains('hidden') ? '+' : '-';
        });
        console.log('script2.js: attached jewelry handler');
    }
    //----------------------------------------- perfume section----------------------------
    const perfume = document.querySelector('.side_articles .article_4_perfume');
    const perfume_info = document.querySelector('.article_4_perfume_info');
    const hr_perfume = document.querySelector('.hr_perfume');
    const plus_perfume = document.querySelector('.perfume_plus');
    if (perfume && perfume_info && hr_perfume && plus_perfume) {
        perfume.addEventListener('click', function() {
            console.log('script2.js: perfume clicked');
            perfume_info.classList.toggle('hidden');
            hr_perfume.classList.toggle('hidden');
            plus_perfume.innerHTML = perfume_info.classList.contains('hidden') ? '+' : '-';
        });
        console.log('script2.js: attached perfume handler');
    }
    //----------------------------------------- cosmetics section----------------------------
    const cosmetics = document.querySelector('.side_articles .article_5_cosmetics');
    const cosmetics_info = document.querySelector('.article_5_cosmetics_info');
    const hr_cosmetics = document.querySelector('.hr_cosmetics');
    const plus_cosmetics = document.querySelector('.cos_plus');
    if (cosmetics && cosmetics_info && hr_cosmetics && plus_cosmetics) {
        cosmetics.addEventListener('click', function() {
            console.log('script2.js: cosmetics clicked');
            cosmetics_info.classList.toggle('hidden');
            hr_cosmetics.classList.toggle('hidden');
            plus_cosmetics.innerHTML = cosmetics_info.classList.contains('hidden') ? '+' : '-';
        });
        console.log('script2.js: attached cosmetics handler');
    }
    //----------------------------------------- glasses section----------------------------
    const glasses = document.querySelector('.side_articles .article_6_glasses');
    const glasses_info = document.querySelector('.article_6_glasses_info');
    const hr_glasses = document.querySelector('.hr_glasses');
    const plus_glasses = document.querySelector('.glass_plus');
    if (glasses && glasses_info && hr_glasses && plus_glasses) {
        glasses.addEventListener('click', function() {
            console.log('script2.js: glasses clicked');
            glasses_info.classList.toggle('hidden');
            hr_glasses.classList.toggle('hidden');
            plus_glasses.innerHTML = glasses_info.classList.contains('hidden') ? '+' : '-';
        });
        console.log('script2.js: attached glasses handler');
    }
    //----------------------------------------- bags section----------------------------
    const bags = document.querySelector('.side_articles .article_7_bags');
    const bags_info = document.querySelector('.article_7_bags_info');
    const hr_bags = document.querySelector('.hr_bags');
    const plus_bags = document.querySelector('.bags_plus');
    if (bags && bags_info && hr_bags && plus_bags) {
        bags.addEventListener('click', function() {
            console.log('script2.js: bags clicked');
            bags_info.classList.toggle('hidden');
            hr_bags.classList.toggle('hidden');
            plus_bags.innerHTML = bags_info.classList.contains('hidden') ? '+' : '-';
        });
        console.log('script2.js: attached bags handler');
    }
    //----------------------------------------- articles section----------------------------
    // let articles = document.querySelectorAll('.article_hover_effect');
    // articles.forEach(function(article) {
    //             article.addEventListener('mouseover', function() {
    //                 article.classList.add('shadow-lg', 'scale-105', 'transition', 'duration-300');
    //             });
    //             article.addEventListener('mouseout', function() {
    //                 article.classList.remove('shadow-lg', 'scale-105', 'transition', 'duration-300');
    //             });
});