$(document).ready(function () {
  // Sticky navbar shadow on scroll
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 50) {
      $(".navbar").addClass("scrolled");
    } else {
      $(".navbar").removeClass("scrolled");
    }
  });

  // Load restaurant data from dummy API
  $.getJSON("api/food.json", function (data) {
    let restaurantList = $("#restaurantList");
    restaurantList.empty();

    $.each(data.restaurants, function (index, restaurant) {
      let card = `
        <div class="col-md-4 mb-4">
          <div class="restaurant-card p-3">
            <img src="${restaurant.image}" alt="${restaurant.name}" />
            <h5 class="mt-3">${restaurant.name}</h5>
            <p class="text-muted">${restaurant.cuisine}</p>
            <p><strong>Rating:</strong> ⭐ ${restaurant.rating}</p>
            <a href="menu.html" class="btn btn-warning btn-sm mt-2">View Menu</a>
          </div>
        </div>
      `;
      restaurantList.append(card);
    });
  });
});
