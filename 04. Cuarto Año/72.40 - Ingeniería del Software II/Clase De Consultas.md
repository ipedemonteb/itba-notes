## Hosteo

Para decidir si hostear en Cloud u On Premise tenemos que mirar:
- **Marco regulatorio**: data residency, es decir, dónde se deben guardar los datos por ley.
- **Temas normativos**: los que hacen a la seguridad física de los datos (cajas cofres, por ejemplo).
- **Costos**: traen un tradeoff, porque en Cloud bajan los costos de operar la infraestructura propia, pero puede subir el costo total.
- **Latencia**

Las opciones para hostear son:
- **Cloud**
- **On Premise**: si ponemos nuestros equipos en un datacenter, también es on premise.

---
## Errores Comunes

Los errores que más se repiten en los ejercicios son:
- Poner colas en una operación request-response. Si es sincrónica (en 5 segundos hay que decir si entró o falló), no podemos tener una cola en el medio, porque no tiene cómo volver la información del resultado de la operación.
- Hacer escalamiento horizontal sin load balancer.
- Cachear datos que no deben ser cacheados.
- Olvidarse entidades externas.
- No tener en cuenta la transaccionalidad, cómo se guarda y dónde.
- Usar bases OLAP para transaccionar.
- Confundir manageability, que tiene que ver con la salud del sistema, con un administrador que puede dar de baja usuarios.

De la caché siempre hay que decir qué se guarda y cuándo se invalida. Además, en las operaciones con coordenadas, si se aplica trigonometría aparece mucho error por el punto flotante.

---
## Atributos de Calidad

Un **riesgo** es una situación posible y probable que nuestro sistema no resuelve. Sobre cada atributo surgieron las siguientes aclaraciones:
- **Auditability**: los logs se tienen que guardar en un lugar distinto al de la operatoria normal y con un control de accesos distinto. Para guardarlos se podría usar una variante del stack ELK, que no vimos.
- **Customizability**: aparece en el ejercicio del banco para pymes. Hay que especificar cómo se va a mostrar y dónde se va a guardar, y mantener separada la data transaccional de la de configuración.
- **Reliability y availability**: la reliability requiere que la availability se mantenga a lo largo del tiempo. La availability se mide estadísticamente, con la cantidad de nueves. La reliability es más estricta, porque habla de que algo funcionará de manera ininterrumpida.
- **Interoperability**: habla de cómo se opera de manera transparente con distintos sistemas. Definir qué hacemos cuando uno se cae es funcionalidad del sistema.
- **Fault tolerance**: habla de cómo seguimos operando a pesar de que una parte del sistema esté caída. El ejemplo clásico es un sistema de millas. No vamos a frenar una compra por esto, después vemos cómo lo compensamos.
- **Accessibility**: probar con distintos usuarios, internacionalización, diseños de HCI y texto alternativo en las imágenes para los lectores de pantalla.
- **Conceptual integrity**: no entra en el parcial.

>[!WARNING] Tradeoff de los WebSockets
>Los WebSockets funcionan de manera stateful, por lo que traen riesgos para availability y fault tolerance. Se puede morir la instancia que está manejando la conexión y nadie la toma. Es un buen tradeoff para poner.

Entonces, para transaccionalidad conviene usar request-response (a confirmar, se habló a las 20:39).

---
## Pendientes

Quedan para ver después las limitaciones de todas las soluciones estudiadas, como por ejemplo cuánto tolera un WebSocket. También falta agregar VPN.
