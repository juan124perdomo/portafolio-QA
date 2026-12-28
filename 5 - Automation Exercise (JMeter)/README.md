# Proyecto 5 · Automation Exercise (pruebas de rendimiento con JMeter)

Prueba de carga básica sobre la API de [Automation Exercise](https://automationexercise.com), la misma aplicación del [Proyecto 3](../3%20-%20Automation%20Exercise%20%28UI%20%2B%20API%29/README.md). Allá se verifica que la API **responde bien**; acá, **cuánto tarda** cuando entran varios usuarios.

[← Volver al portafolio](../README.md)

**Petición probada:** `GET https://automationexercise.com/api/productsList` (lista de productos)
**Herramienta:** Apache JMeter 5.6.3

---

## Qué hay en esta carpeta

| Archivo | Contenido |
|---|---|
| `carga-productos.jmx` | El plan de prueba |
| `img/` | Capturas de las ejecuciones |

La carpeta `resultados/` se genera al correr la prueba y no se sube al repositorio.

---

## Diseño de la prueba

| Parámetro | Valor |
|---|---|
| Usuarios | 5 |
| Ramp-up | 5 segundos (entra uno por segundo) |
| Repeticiones | 1 |

**La carga es baja a propósito:** es un sitio público de práctica y no corresponde saturarlo. El objetivo es mostrar cómo se diseña, se ejecuta y se lee una prueba de este tipo, no medir el límite del servidor.

### Verificaciones

| Verificación | Qué comprueba | Por qué |
|---|---|---|
| Response Assertion | El cuerpo contiene `"responseCode": 200` | Esta API puede responder HTTP 200 con un error adentro del cuerpo. Mirar solo el status no alcanza |
| Duration Assertion | Ninguna respuesta tarda más de 3000 ms | Límite definido para este ejercicio. En un proyecto real sale del requisito |

Para confirmar que la verificación de tiempo detecta demoras, bajé el límite a 100 ms: fallaron las 5 peticiones, como se esperaba. Después lo volví a 3000.

---

## Resultados (28-dic-2026)

| Ejecución | Peticiones | Error | Promedio | Mínimo | Máximo |
|---|---|---|---|---|---|
| Con un error 503 | 5 | **20%** | 1574 ms | 1237 ms | 1848 ms |
| Sin errores | 5 | 0% | 644 ms | 447 ms | 805 ms |
| Por consola, con reporte HTML | 5 | 0% | 828 ms | 576 ms | 1356 ms |

![Reporte HTML de JMeter](img/reporte-html.png)

![Ejecución sin errores](img/resumen-ok.jpg)

---

## Hallazgos

**1. Una de 5 peticiones respondió 503 Service Unavailable.** Fue la primera de la ejecución, cuando todavía no habían entrado los demás usuarios de la prueba, así que no se puede atribuir a esta carga. No se repitió en las ejecuciones siguientes de ese día.

![Resumen con 20% de error](img/resumen-503.png)

![Detalle de la respuesta 503](img/detalle-503.png)

**2. El promedio solo no alcanza.** En la ejecución por consola el promedio fue de 828 ms, pero la petición más lenta tardó 1356 ms. Por eso se reportan también el mínimo y el máximo.

**Límite de estos datos:** con 5 peticiones por ejecución, los números describen lo que pasó en cada una, pero no alcanzan para sacar conclusiones sobre la capacidad del sitio.

---

## Cómo correrla

Requiere JMeter 5.6.3 y Java. La usé con **Java 8**: con Java 26 la ventana de JMeter muestra errores (`NoClassDefFoundError: java/applet/Applet`).

Desde esta carpeta, con `jmeter` en el PATH:

```powershell
jmeter -n -t carga-productos.jmx -l resultados\datos.jtl -j resultados\jmeter.log -e -o resultados\reporte
```

El reporte queda en `resultados\reporte\index.html`. Para volver a correrla hay que borrar antes la carpeta `resultados`.
