// 預設今天日期
window.addEventListener("DOMContentLoaded", () => {
    const today = new Date().toISOString().split("T")[0]; // 格式為 yyyy-mm-dd
    document.getElementById("product-date").value = today;
});

// 開啟與關閉Modal
function open_input_table() {
    document.getElementById("addModal").style.display = "block";
}
function close_input_table() {
    document.getElementById("addModal").style.display = "none";
}



function initialize_count() {
    const productAmount = document.getElementById("product-amount");
    const productPrice = document.getElementById("product-price");
    const productTotal = document.getElementById("product-total");
    productAmount.value = 0; // 清空原本選項
    productPrice.innerHTML = 0 + " 元"; // 清空原本選項
    productTotal.value = 0; // 清空原本選項
    updateInputSize();
};

function selectCategory() {
    initialize_count();
    const selectedCategory = document.getElementById("product-category").value;
    // 發送 GET 請求到後端
    fetch(`/product?category=${selectedCategory}`)
    .then(response => {
        if (!response.ok) {
            throw new Error("伺服器回傳錯誤");
        }
        return response.json(); // 假設後端回傳 JSON 格式資料
    })
    .then(result => {
        // 將後端回傳的商品更新到 product-name 的 <select>
        const productSelect = document.getElementById("product-name");
        productSelect.innerHTML = "<option value=''>請選擇商品</option>"; // 初始化原本選項

            if (Array.isArray(result.product)) {
                result.product.forEach(product => {
                    const option = document.createElement("option");
                    option.value = product;
                    option.text = product;
                    productSelect.appendChild(option);
                });
            }
        })
        .catch(error => {
            console.error("發生錯誤：", error);
        });
}

function selectProduct() {
    initialize_count();
    const selectedProduct = document.getElementById("product-name").value;
    // 發送 GET 請求到後端
    fetch(`/product?product=${selectedProduct}`)
    .then(response => {
        if (!response.ok) {
            throw new Error("伺服器回傳錯誤");
        }
        return response.json(); // 假設後端回傳 JSON 格式資料
    })
    .then(result => {
        // 將後端回傳的商品更新到 product-name 的 <select>
        const productPrice = document.getElementById("product-price");
        if (result.price !== null) {
            productPrice.innerHTML = result.price + " 元"; // 更新價格
        }
        })
        .catch(error => {
            console.error("發生錯誤：", error);
        });
}

function countTotal() {
    const productPrice = document.getElementById("product-price").innerHTML;
    const productamount = document.getElementById("product-amount").value;
    const productTotal = document.getElementById("product-total");
    if (productPrice !== null && productamount !== null) {
        productTotal.value = parseInt(productPrice) * parseInt(productamount);
    }
    updateInputSize();
}

function delete_data(value) {
    // 發送 DELETE 請求到後端
    fetch(`/product?order_id=${value}`, {
        method: "DELETE",
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("伺服器回傳錯誤");
        }
        return response.json(); // 假設後端回傳 JSON 格式資料
    })
    .then(result => {
        console.log(result); // 在這裡處理成功的回應
        close_input_table(); // 關閉 modal
        location.assign('/'); // 重新載入頁面
    })
    .catch(error => {
        console.error("發生錯誤：", error);
    });
}

function updateInputSize() {
    const input = document.getElementById('product-total');
    input.size = input.value.length || 1;
}
