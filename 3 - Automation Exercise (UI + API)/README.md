# Proyecto 3 · Automation Exercise (interfaz + API)

Una tienda en línea que expone **interfaz y API en la misma aplicación**. Eso permite probar los dos lados de un mismo flujo, algo que los proyectos 1 y 2 muestran por separado.

[← Volver al portafolio](../README.md)

**Aplicación bajo prueba:** [Automation Exercise](https://automationexercise.com)
**Módulos cubiertos:** Autenticación (registro, inicio y cierre de sesión, eliminación de cuenta) · Productos (catálogo, búsqueda, categorías, marcas y detalle)

| Etapa | Estado |
|---|---|
| Análisis funcional | ✅ Terminado |
| Plan de pruebas | ✅ Terminado |
| Ejecución manual con evidencias | ✅ Terminado: 30 casos, todos OK |
| Automatización de la API (Playwright `request`) | ✅ Terminado: 14 endpoints, 16 pruebas |
| Automatización de la interfaz (inicio de sesión y búsqueda) | ✅ Terminado: 3 pruebas, 2 de ellas híbridas (API + interfaz) |
| Integración continua | ✅ Terminado: GitHub Actions en 3 navegadores |

---

## Qué hay en cada carpeta

| Carpeta | Contenido |
|---|---|
| `01 - Analisis funcional` | Dos historias de usuario con cabecera Rol / Funcionalidad / Objetivo, restricciones del módulo y criterios de aceptación en formato Given / When / Then. |
| `02 - Plan de pruebas` | Matrices de casos diseñados antes de ejecutar: tipo de prueba, datos, elemento a probar y resultado esperado. |
| `03 - Modulos probados` | Ejecución real: matrices con estado (OK / NOK / PDTE) y fecha, y un documento de evidencias por módulo con las capturas de cada caso. |
| `04 - automatizacion-playwright` | Pruebas automatizadas con Playwright: la API completa, el inicio de sesión (correcto e incorrecto) y la búsqueda por la interfaz. |

---

## Análisis funcional

La aplicación es pública y no tiene documentación de requisitos. Las historias de usuario las escribí como analista, a partir de explorar la aplicación, y cada regla del apartado **Restricciones** salió de verificarla en el sistema.

| Historia de usuario | Escenarios |
|---|---|
| **HU 1 · Registro e inicio de sesión** | 8: acceso, registro con email repetido, registro con campos vacíos, registro exitoso, inicio de sesión fallido y exitoso, cierre de sesión y eliminación de cuenta |
| **HU 2 · Productos y búsqueda** | 7: acceso al catálogo, búsqueda sin resultados, con el campo vacío y exitosa, filtro por categoría, filtro por marca y detalle de producto |

---

## Ejecución manual

| Módulo | Casos | Positivos | Negativos | Borde | Exploratorios | Resultado |
|---|---|---|---|---|---|---|
| Autenticación | 15 | 7 | 7 | 1 | — | 15 OK |
| Productos | 15 | 8 | 2 | 3 | 2 | 15 OK |
| **Total** | **30** | **15** | **9** | **4** | **2** | **30 OK** |

El diseño no se queda en el camino feliz: la mitad de los casos de Autenticación son negativos (email repetido, formato de email inválido, campos obligatorios vacíos, contraseña incorrecta, iniciar sesión con una cuenta ya eliminada).

Los casos exploratorios documentan comportamientos que no se ven a simple vista. Por ejemplo, el buscador no compara solo con el nombre del producto, sino también con su categoría: buscar *"top"* devuelve camisas de la subcategoría *Tops & Shirts*.

---

## Automatización

### API (`tests/api-productos.spec.ts`)

Cubre los 14 endpoints documentados: productos, marcas, búsqueda, inicio de sesión y el ciclo de vida de una cuenta (crear, consultar, editar y eliminar).

**Hallazgo:** la API responde **HTTP 200 incluso cuando hay un error**. El error real viene dentro del cuerpo, en `responseCode` (405, 400 o 404). Una prueba que solo mira el status daría por buena una petición rechazada. Por eso cada prueba verifica también el cuerpo.

Las pruebas que crean una cuenta y después la editan o la eliminan van en `test.describe.serial`, porque cada paso depende del anterior.

### Inicio de sesión: pruebas híbridas (`tests/hibrido.spec.ts` y `tests/loginIncorrecto.spec.ts`)

1. **Antes** (`beforeEach`): crea una cuenta nueva por API.
2. **Prueba**, por la interfaz:
   - **Contraseña correcta:** verifica que entró con esa cuenta.
   - **Contraseña incorrecta:** verifica que no sale de la página de inicio de sesión y que aparece *"Your email or password is incorrect!"*.
3. **Después** (`afterEach`): elimina la cuenta por API, aunque la prueba falle.

Así las pruebas no dependen de datos creados a mano y no dejan cuentas sueltas.

### Búsqueda de producto (`tests/busqueda.spec.ts`)

Busca *"Blue Top"* por la interfaz y verifica que el resultado es ese producto. No usa la API porque el producto ya existe: no hay datos que preparar ni que borrar.

**Prueba intermitente resuelta:** en WebKit fallaba porque comprobaba el resultado cuando la página todavía mostraba los 34 productos del catálogo. Ahora espera primero el título *"Searched Products"*, que solo aparece después de buscar, en lugar de usar una pausa fija.

### Alcance

El sitio publica [26 casos de prueba](https://automationexercise.com/test_cases) sugeridos. Este proyecto se concentra en **Autenticación y Productos**, los dos módulos analizados y probados manualmente. Quedan fuera el carrito, la compra, el formulario de contacto y la suscripción. El carrito se trabaja en el [Proyecto 1](../1%20-%20SauceDemo%20%28UI%29/README.md).

### Integración continua

Corre en GitHub Actions en cada push, en Chromium, Firefox y WebKit, igual que el [Proyecto 1](../1%20-%20SauceDemo%20%28UI%29/README.md). Las credenciales de prueba se guardan como *secrets* del repositorio: nunca se suben al código.

### Cómo correrlo

```powershell
cd "3 - Automation Exercise (UI + API)/04 - automatizacion-playwright"
npm ci
npx playwright install
npx playwright test
```

Necesita un archivo `.env` con `TEST_EMAIL` y `TEST_PASSWORD` de una cuenta existente.
