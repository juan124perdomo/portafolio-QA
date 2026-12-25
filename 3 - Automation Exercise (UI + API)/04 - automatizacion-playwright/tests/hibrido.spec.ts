import {test,expect} from '@playwright/test';

test.describe("Pruebas Hibridas",() => {
    const nuevoUsuario = {
        name: "QA Hibrido",
        email: `qa.hibrido.${Date.now()}@example.com`,  // único en cada corrida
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
    test.beforeEach(async ({request}) => {
        
        const response = await request.post("https://automationexercise.com/api/createAccount", {
        form: nuevoUsuario});

        expect(response.status()).toBe(200);

        const body = await response.json();
        
        expect(body.responseCode).toBe(201);
        expect(body.message).toBe("User created!");
        
    })

    test("Inicia sesión con la cuenta creada por API", async ({page}) => {
        await page.goto("https://automationexercise.com/login");
        await page.fill("input[data-qa='login-email']", nuevoUsuario.email);
        await page.fill("input[data-qa='login-password']", nuevoUsuario.password);
        await page.click("button[data-qa='login-button']");
        await expect(page).toHaveURL("https://automationexercise.com/");
        await expect(page.getByText("Logged in as QA Hibrido")).toBeVisible();
    });

    test.afterEach("Eliminar usuario", async ({request}) => {
        
        const response = await request.delete("https://automationexercise.com/api/deleteAccount",{
            form: { email: nuevoUsuario.email, password: nuevoUsuario.password }
        });
        expect(response.status()).toBe(200);

    const body = await response.json();
    
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe("Account deleted!");
    
    });
});