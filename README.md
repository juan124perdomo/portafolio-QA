# Portafolio QA — Juan Felipe Perdomo Merchán

[![Pruebas automatizadas](https://github.com/juan124perdomo/portafolio-QA/actions/workflows/playwright.yml/badge.svg)](https://github.com/juan124perdomo/portafolio-QA/actions/workflows/playwright.yml)

Analista Funcional y de Calidad de Software (QA). Cada carpeta es un proyecto sobre una aplicación pública distinta, con su propio README.

---

## Proyectos

| Proyecto | Qué se prueba | Qué muestra |
|---|---|---|
| [**1 · SauceDemo**](1%20-%20SauceDemo%20%28UI%29/README.md) | Interfaz de una tienda: login, catálogo, carrito y checkout | Ciclo completo: análisis funcional, plan de pruebas, ejecución manual con evidencias, un **defecto encontrado** y convertido en prueba de regresión, y automatización con Playwright + TypeScript (Page Object Model) corriendo en **GitHub Actions** |
| [**2 · Reqres**](2%20-%20Reqres%20%28API%29/README.md) | API REST: inicio de sesión y consulta de usuarios | Colección de Postman con 14 tests (casos positivos y negativos), ejecución por consola con **Newman** y reporte HTML |
| [**3 · Automation Exercise**](3%20-%20Automation%20Exercise%20%28UI%20%2B%20API%29/README.md) | Tienda con interfaz y API: registro, inicio de sesión, catálogo y búsqueda | Análisis funcional con historias de usuario, plan de pruebas y **30 casos ejecutados** con evidencias (positivos, negativos, de borde y exploratorios). Automatización con Playwright de **los 14 endpoints de la API**, **pruebas híbridas** de inicio de sesión correcto e incorrecto (cuenta creada por API, inicio por la interfaz) y búsqueda de producto, en integración continua |
| [**4 · CountryInfo**](4%20-%20CountryInfo%20%28SOAP%29/README.md) | Servicio web SOAP: capital de un país | Colección de Postman con 9 tests sobre XML: camino feliz, dato inexistente, formato no soportado y XML inválido, con un **hallazgo** documentado (el servicio no responde con `soap:Fault` ante un error) |
| [**5 · Automation Exercise**](5%20-%20Automation%20Exercise%20%28JMeter%29/README.md) | Rendimiento de la API: lista de productos con 5 usuarios | Prueba de carga básica con **JMeter**: verificación de contenido y de tiempo de respuesta, ejecución por consola con reporte HTML y un error **503** documentado |

---

## Herramientas

Playwright · TypeScript · Node.js · Postman (REST y SOAP) · Newman · JMeter · Git y GitHub · GitHub Actions · Excel y Word para la documentación de pruebas · Azure DevOps (gestión de defectos, en entorno laboral)

---

## Contacto

[LinkedIn](https://www.linkedin.com/in/juan-felipe-perdomo-merchan/) · juanfelipeperdomo41@gmail.com
