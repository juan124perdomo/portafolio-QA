import {test,expect} from '@playwright/test';

//API 1: Get All Products List
test("Peticion GET para traer la lista de productos", async ({request}) => {
    const response = await request.get("https://automationexercise.com/api/productsList");

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products.length).toBeGreaterThan(0);


});

//API 2: POST To All Products List
test("Peticion POST To All Products List", async ({ request }) => {
    const response = await request.post("https://automationexercise.com/api/productsList");

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe("This request method is not supported.");
});

//API 3: Get All Brands List
test("Peticion GET con brandslist ", async ({request}) => {
    const response = await request.get("https://automationexercise.com/api/brandsList");

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body.brands)).toBe(true);
    expect(body.brands.length).toBeGreaterThan(0);
});

//API 4: PUT To All Brands List
test("Peticion PUT To All Brands List", async ({ request }) => {
    const response = await request.put("https://automationexercise.com/api/brandsList");

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe("This request method is not supported.");
});
//API 5: POST To Search Product
test("Peticion POST Buscando un producto con parametro", async ({ request }) => {
    const response = await request.post("https://automationexercise.com/api/searchProduct", {
    form: { search_product: "top" }   // en vez de data: { ... }
});

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
});

//API 6: POST To Search Product without search_product parameter
test("Peticion POST buscando producto sin parametro", async ({ request }) => {
    const response = await request.post("https://automationexercise.com/api/searchProduct");

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toBe("Bad request, search_product parameter is missing in POST request.");
});

//API 7: POST To Verify Login with valid details
test("POST verifyLogin con datos válidos responde User exists", async ({ request }) => {
    const response = await request.post("https://automationexercise.com/api/verifyLogin", {
    form: { email: process.env.TEST_EMAIL, password: process.env.TEST_PASSWORD } 
});

    expect(response.status()).toBe(200);

    const body = await response.json();
    
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe("User exists!");
});

//API 8: POST To Verify Login without email parameter
test("POST verifyLogin sin email responde 400", async ({ request }) => {
    const response = await request.post("https://automationexercise.com/api/verifyLogin", {
    form: { password: process.env.TEST_PASSWORD } 
});

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toBe("Bad request, email or password parameter is missing in POST request.");
});

//API 9: DELETE To Verify Login
test("DELETE verifyLogin responde 405", async ({ request }) => {
    const response = await request.delete("https://automationexercise.com/api/verifyLogin");

    expect(response.status()).toBe(200);

    const body = await response.json();
    
    expect(body.responseCode).toBe(405);    
    expect(body.message).toBe("This request method is not supported.");
});

//API 10: POST To Verify Login with invalid details
test("Peticion POST login con detalles inválidos", async ({ request }) => {
    const response = await request.post("https://automationexercise.com/api/verifyLogin", {
    form: { email:"invalid@example.com", password: "invalidpassword" } 
});

    expect(response.status()).toBe(200);

    const body = await response.json();
    
    expect(body.responseCode).toBe(404);
    expect(body.message).toBe("User not found!");
});

//API 11: POST To Create/Register User Account
test("Peticion POST para crear una cuenta de usuario", async ({ request }) => {

    const nuevoUsuario = {
        name: "Test User",
        email: `test.user.${Date.now()}@example.com`,  // único en cada corrida
        password: "Clave123*",
        title: "Mr",
        birth_date: "15",
        birth_month: "6",
        birth_year: "1995",
        firstname: "Test",
        lastname: "User",
        company: "QA Corp",
        address1: "Calle Falsa 123",
        address2: "",
        country: "Colombia",
        zipcode: "760001",
        state: "Valle del Cauca",
        city: "Cali",
        mobile_number: "3001234567",
    };

    const response = await request.post("https://automationexercise.com/api/createAccount", {
    form: nuevoUsuario});

    expect(response.status()).toBe(200);

    const body = await response.json();
    
    expect(body.responseCode).toBe(201);
    expect(body.message).toBe("User created!");
});

//API 12: DELETE METHOD To Delete User Account
test.describe.serial("Crear y eliminar un usuario", () => {
    const nuevoUsuario = {
        name: "QA Test User",
        email: `QAtest.user.${Date.now()}@example.com`,  // único en cada corrida
        password: "Clave123*",
        title: "Mr",
        birth_date: "15",
        birth_month: "6",
        birth_year: "1995",
        firstname: "Test",
        lastname: "User",
        company: "QA Corp",
        address1: "Calle Falsa 123",
        address2: "",
        country: "Colombia",
        zipcode: "760001",
        state: "Valle del Cauca",
        city: "Cali",
        mobile_number: "3011234567",
    }
    test("Crear usuario", async ({request}) => {
    const response = await request.post("https://automationexercise.com/api/createAccount", {
    form: nuevoUsuario});

    expect(response.status()).toBe(200);

    const body = await response.json();
    
    expect(body.responseCode).toBe(201);
    expect(body.message).toBe("User created!");
    });

    test("Eliminar usuario", async ({request}) => {
        const response = await request.delete("https://automationexercise.com/api/deleteAccount",{
            form: { email: nuevoUsuario.email, password: nuevoUsuario.password }
        });
        expect(response.status()).toBe(200);

    const body = await response.json();
    
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe("Account deleted!");
    });
});

//API 13: PUT METHOD To Update User Account
test.describe.serial("Crear y editar un usuario", () => {
    const nuevoUsuario = {
        name: "QA Test User",
        email: `QAtest.user.${Date.now()}@example.com`,  // único en cada corrida
        password: "Clave123*",
        title: "Mr",
        birth_date: "15",
        birth_month: "6",
        birth_year: "1995",
        firstname: "Test",
        lastname: "User",
        company: "QA Corp",
        address1: "Calle Falsa 123",
        address2: "",
        country: "Colombia",
        zipcode: "760001",
        state: "Valle del Cauca",
        city: "Cali",
        mobile_number: "3011234567",
    }
    test("Crear usuario", async ({request}) => {
    const response = await request.post("https://automationexercise.com/api/createAccount", {
    form: nuevoUsuario});

    expect(response.status()).toBe(200);

    const body = await response.json();
    
    expect(body.responseCode).toBe(201);
    expect(body.message).toBe("User created!");
    });

    test("Editar usuario", async ({request}) => {
        const response = await request.put("https://automationexercise.com/api/updateAccount",{
        form: { email: nuevoUsuario.email,
                password: nuevoUsuario.password,
                city: "Palmira",}});
        expect(response.status()).toBe(200);

    const body = await response.json();
    
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe("User updated!");
    });
});

//API 14: GET user account detail by email
test("Peticion Get pidiendo detalle de usuario por email", async ({ request }) => {
    const response = await request.get("https://automationexercise.com/api/getUserDetailByEmail", {
        params: { email: process.env.TEST_EMAIL }
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.user.email).toBe(process.env.TEST_EMAIL);
});