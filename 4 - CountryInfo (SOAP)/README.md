# Proyecto 4 · CountryInfo (pruebas de un servicio SOAP con Postman)

Colección de Postman que prueba un servicio web **SOAP** público: [CountryInfoService](http://webservices.oorsprong.org/websamples.countryinfo/CountryInfoService.wso), que responde datos de países.

Complementa el [Proyecto 2 · Reqres](../2%20-%20Reqres%20%28API%29/README.md), que prueba una API **REST**. Muchos sistemas de bancos, aseguradoras y entidades públicas todavía exponen servicios SOAP, y se prueban distinto.

[← Volver al portafolio](../README.md)

**Servicio bajo prueba:** `http://webservices.oorsprong.org/websamples.countryinfo/CountryInfoService.wso`
**Operación probada:** `CapitalCity` (capital de un país a partir de su código ISO)
**Herramienta:** Postman

---

## Qué cambia respecto a REST

| | REST (Proyecto 2) | SOAP (este proyecto) |
|---|---|---|
| Formato | JSON | XML, dentro de un sobre `soap:Envelope` |
| Método | GET, POST, PUT, DELETE | Siempre POST, a la misma URL |
| Qué se pide | Lo indica la URL | Lo indica el XML del cuerpo |
| Encabezado | `application/json` | `text/xml`, obligatorio |
| Cómo se verifica | `pm.response.json()` | Se busca el texto dentro del XML con `pm.response.text()` |

---

## Qué hay en esta carpeta

| Archivo | Contenido |
|---|---|
| `CountryInfo SOAP.postman_collection.json` | La colección: 4 requests y 9 tests |
| `img/runner-soap.png` | Captura de la última ejecución completa |

No usa entorno ni credenciales: el servicio es público.

---

## Qué cubre

| Caso | Qué se manda | Resultado esperado | Tests |
|---|---|---|---|
| Capital de un país | Código `CO` | 200 y `Bogota` en `CapitalCityResult` | 2 |
| Capital de un país inexistente | Código `XX` | 200 y `Country not found in the database` | 2 |
| Content-Type no soportado | El sobre correcto, con `Content-Type: application/xml` | 415 | 2 |
| XML mal formado | El sobre sin la etiqueta de cierre `</CapitalCity>` | 500 | 3 |

**4 requests, 9 tests.** Son cifras distintas porque un mismo request puede tener varias verificaciones.

---

## Hallazgos

**1. Un dato que no existe responde 200.** Pedir la capital del código `XX` no devuelve un error HTTP: devuelve 200 con el texto `Country not found in the database` dentro del resultado. Una prueba que solo mirara el status lo daría por correcto, por eso el test verifica también el contenido.

**2. Ante un XML inválido no devuelve un SOAP Fault.** El estándar SOAP indica que un error se responde con un sobre `soap:Fault` que explique la causa. Este servicio responde 500, que es lo correcto, pero con una **página HTML genérica del servidor web** en lugar del sobre XML. Un sistema que consuma el servicio esperaría XML y no podría leer el motivo del error. El test `Hallazgo: no devuelve SOAP Fault` deja documentado ese comportamiento.

**3. El servicio exige `text/xml`.** Con `application/xml`, que es lo que Postman pone por defecto al elegir XML, responde 415 Unsupported Media Type. Lo encontré al armar el primer request, y quedó como caso de prueba.

---

## Última ejecución

17-dic-2026, con el Runner de Postman: **9/9 en verde**, 0 errores.

![Ejecución de la colección en el Runner de Postman](img/runner-soap.png)

---

## Cómo usarla

1. En Postman, **Import** y seleccionar `CountryInfo SOAP.postman_collection.json`.
2. Ejecutar la colección con el **Runner** (`···` sobre la colección → **Run**) o cada request por separado con **Send**.
