const customerName = "Virat kohli";
const customerPhone = 9654783229;

const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiVmlyYXQga29obGkiLCJwaG9uZSI6Ijk2NTQ3ODMyMjkiLCJlbWFpbCI6ImtvaGxpQGdtYWlsLmNvbSIsImFkZHJlc3MiOiI1Ni9jZCBsb25kb24gY2l0eSBlbmdsYW5kIHVrIiwicGFzc3dvcmQiOiIkMmIkMTAkS1RzSFprWS5RbHN0MmtEbWdjR3JwZXVRMmNDNnhjeGtNby9JeTQvelZTYzFnLnNwNEp1Z08iLCJfaWQiOiI2OTAxZWViODk2M2EzNjU1NmJmNmJmM2EiLCJjcmVhdGVkQXQiOiIyMDI1LTEwLTI5VDEwOjM4OjQ4LjU1N1oiLCJ1cGRhdGVkQXQiOiIyMDI1LTEwLTI5VDEwOjM4OjQ4LjU1N1oiLCJfX3YiOjAsImlhdCI6MTc2MTczNDMyOCwiZXhwIjoxNzYxNzM3OTI4fQ.2wSSDEPdrDCPk3ZhkGXNuRcwsJU-wC4V5rfXkcl27v8";
const createCustomer = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/v1/customer", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        name: "Virat kohli",
        phone: "9654783229",
        email: "kohli@gmail.com",
        address: "56/cd london city england uk",
        password: "kohli@18",
      }),
    });
    if (response.ok) {
      const data = await response.json();
      console.log(data);
    }
  } catch (err) {
    console.error(err);
  }
};

const getcustomers = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/v1/customer", {
      method: "GET",
      headers: {
        "content-type": "application/json",
      },
    });
    if (response.ok) {
      const data = await response.json();
      console.log(data);
    }
  } catch (err) {
    console.error(err);
  }
};

const createMenu = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/v1/menu/", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        restaurantId: 1,
        name: "Butter chicken",
        category: "Non-veg",
        price: 299,
        isVeg: false,
        isNonVeg: true,
        currency: "Rupee",
        isAvailable: true,
        preparationTime: "1h",
        ingredients: "butter chicken",
        imageUrl: "butterChicken.jpg",
      }),
    });
    if (response.ok) {
      const data = await response.json();
      console.log(data);
    }
  } catch (err) {
    console.error(err);
  }
};

const getMenu = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/v1/menu/", {
      method: "GET",
      headers: {
        "content-type": "application/json",
      },
    });
    if (response.ok) {
      const data = await response.json();
      console.log(data);
    }
  } catch (err) {
    console.error(err);
  }
};

const updateMenu = async () => {
  const id = "6901e97b7c66cd2c7b6cab73";
  try {
    const response = await fetch(`http://localhost:5000/api/v1/menu/${id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        isAvailable: false,
      }),
    });
    if (response.ok) {
      const data = await response.json();
      console.log(data);
    }
  } catch (err) {
    console.error(err);
  }
};

const getMenuByRestaurant = async () => {
  const resId = 1;
  try {
    const response = await fetch(`http://localhost:5000/api/v1/menu/${resId}`, {
      method: "GET",
      headers: {
        "content-type": "application/json",
      },
    });
    if (response.ok) {
      const data = await response.json();
      console.log(data);
    }
  } catch (err) {
    console.error(err);
  }
};

const deleteMenu = async () => {
  const menuId = "";
  try {
    const response = await fetch(
      `http://localhost:5000/api/v1/menu/${menuId}`,
      {
        method: "DELETE",
        headers: {
          "content-type": "application/json",
        },
      }
    );
    if (response.ok) {
      const data = await response.json();
      console.log(data);
    }
  } catch {
    console.error(err);
  }
};

const createOrder = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/v1/orders/", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        customerName: customerName,
        customerPhone: customerPhone,
        menu_id: "6901e97b7c66cd2c7b6cab73",
      }),
    });
    if (response.ok) {
      const data = await response.json();
      console.log(data);
    }
  } catch (err) {
    console.error(err);
  }
};
const getAllOrders = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/v1/orders/", {
      method: "GET",
      headers: {
        "content-type": "application/json",
      },
    });
    if (response.ok) {
      const data = await response.json();
      console.log(data);
    }
  } catch (err) {
    console.error(err);
  }
};

const findOrderById = async () => {
  const orderId = "6901e97b7c66cd2c7b6cab73";
  try {
    const response = await fetch(
      `http://localhost:5000/api/v1/orders/order/${orderId}`,
      {
        method: "GET",
        headers: {
          "content-type": "application/json",
        },
      }
    );
    if (response.ok) {
      const data = await response.json();
      console.log(data);
    }
  } catch {
    console.error(err);
  }
};

const updatedOrder = async () => {
  const status = "delivered";
  const orderId = "6901e97b7c66cd2c7b6cab73";
  try {
    const response = await fetch(
      `http://localhost:5000/api/v1/orders/${orderId}`,
      {
        method: "PUT",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          status: status,
        }),
      }
    );
    if (response.ok) {
      const data = await response.json();
      console.log(data);
    }
  } catch {
    console.error(err);
  }
};
const cancelOrder = async () => {
  const cancelOrder = "6901e97b7c66cd2c7b6cab73";

  try {
    const response = await fetch(
      `http://localhost:5000/api/v1/orders/cancel/${cancelOrder}`,
      {
        method: "PUT",
        headers: {
          "content-type": "application/json",
        },
      }
    );
    if (response.ok) {
      const data = await response.json();
      console.log(data);
    }
  } catch {
    console.error(err);
  }
};

const buttons = document.getElementsByTagName("button");
console.log(buttons);

buttons[0].addEventListener("click", (e) => {
  createCustomer();
});

buttons[1].addEventListener("click", (e) => {
  getcustomers();
});
buttons[4].addEventListener("click", (e) => {
  createMenu();
});
buttons[5].addEventListener("click", (e) => {
  getMenu();
});
buttons[6].addEventListener("click", (e) => {
  updateMenu();
});
buttons[8].addEventListener("click", (e) => {
  getMenuByRestaurant();
});

buttons[9].addEventListener("click", (e) => {
  createOrder();
});

buttons[10].addEventListener("click", (e) => {
  getAllOrders();
});
buttons[11].addEventListener("click", (e) => {
  updatedOrder();
});
buttons[12].addEventListener("click", (e) => {
  cancelOrder();
});
buttons[13].addEventListener("click", (e) => {
  findOrderById();
});
