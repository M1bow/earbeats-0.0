window.onload = async () => {
  try {
    const res = await fetch("http://localhost:3000/products/headphone");
    const products = await res.json();

    const contentList = document.querySelector(".content-list");
    let counter = document.querySelector(".cur");
    let total = document.querySelector(".total");
    console.log(products);
    contentList.innerHTML = "";

    total.textContent =
      products.length >= 10 ? `${products.length}` : `0${products.length}`;
    products.forEach((e) => {
      const item = document.createElement("div");
      item.classList.add("item");
      item.innerHTML = `
      <div class="item-intro">
            <div class="name">
              <span class="brand">${e.product_company}</span>
              <div class="product-name">${e.product_name}</div>
            </div>
            <p>
            ${e.product_desc}
            </p>
            <div class="more">
              <!-- mariam waleed -->
              <button class="moreBtn">
                Explore Product
                <img
                  src="./imgs/svg/north_east_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
                />
              </button>
            </div>
          </div>
          <img src="${e.product_img}" alt="" />
          <div class="item-details animateShow">
            <div class="detail-intro">
              <div class="name">
                <span class="brand">${e.product_company}</span>
                <div class="product-name">${e.product_name}</div>
              </div>
              <div class="colors">
              </div>

              <div class="description">
                <p>
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Sequi, quia?
                </p>
                <p>
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Sequi, quia?
                </p>
                <p>
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Sequi, quia?
                </p>
              </div>

              <div class="efficiency _m1r1q">
                <div class="pt">
                  <h3>Frequency range</h3>
                  <div class="percentage">
                    <div class="line"></div>
                  </div>
                </div>

                <div class="pt">
                  <h3>Noise canceling</h3>
                  <div class="percentage">
                    <div class="line"></div>
                  </div>
                </div>

                <div class="pt">
                  <h3>Battary lifetime</h3>
                  <div class="percentage">
                    <div class="line"></div>
                  </div>
                </div>
              </div>

              <div class="completeBtn">
                <button class="checkBtn">
                  Watch Complectation
                  <img
                    src="./imgs/svg/north_east_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
                    alt=""
                  />
                </button>
              </div>
            </div>
          </div>
          <div class="item-content">
            <div class="item-components">
              <h3>Set includes:</h3>
              <div class="note">
                <h4>1. EvoBuds M5</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Nihil, numquam.
                </p>
              </div>
              <div class="note">
                <h4>2. EvoBuds M5</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Nihil, numquam.
                </p>
              </div>
              <div class="note">
                <h4>3. EvoBuds M5</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Nihil, numquam.
                </p>
              </div>
            </div>
            <div class="item-component-imgs">
              <img src="./imgs/products/no1_1.png" alt="" /><img
                src="./imgs/products/no1_2.png"
                alt=""
              />
              <img src="./imgs/products/no1_3.png" alt="" />
            </div>
            <div class="buyBtn">
              <button class="buy">
                Buy for
                <img
                  src="./imgs/svg/north_east_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
                />
              </button>
              <span class="price">$${e.price}</span>
            </div>
          </div>
        </div>
      
      `;

      contentList.appendChild(item);
    });

    let moreBtns = document.querySelectorAll(".moreBtn");
    let list = document.querySelector(".content-list");
    let section = document.querySelector("section");

    moreBtns.forEach((e) => {
      e.onclick = function () {
        section.classList.add("showMore");
      };
    });

    let watchCompleteBtn = document.querySelectorAll(".checkBtn");

    watchCompleteBtn.forEach((e) => {
      e.onclick = function () {
        section.classList.add("showLastPage");
      };
    });
  } catch (err) {
    console.log(err);
  }
};
