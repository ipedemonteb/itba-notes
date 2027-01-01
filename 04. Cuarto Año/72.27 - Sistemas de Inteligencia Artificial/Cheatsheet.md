## Unidad 1 - Introducción

La **inteligencia artificial** es un sistema que sensa, procesa y actúa de manera que es adecuada en un contexto físico y temporal particular. Requiere una corporización para manifestarse con claridad y es un continuo, un "moving goalpost". Presenta Autonomía como un comportamiento emergente y manifiesta una conciencia, que se materializa como comportamientos que representan un conocimiento sobre su propia existencia, en relación al contexto físico y temporal, y una diferenciación en relación a los otros.

---
## Unidad 2 - Agentes y Ambientes

El **agente** es entonces todo aquello que puede considerarse que percibe y responde o actúa en un ambiente, de forma independiente (autónomo). Tenemos distintos tipos según su comportamiento y su conocimiento.
- Racional
- Omnisciente
- Con estado interno (basados en modelos) o sin (reactivos)

Un **ambiente** es un conjunto de componentes que conforman al entorno del problema. Pueden contener uno o más agentes. Aquí también podemos diferenciar distintos tipos según sus características.
- Totalmente vs Parcialmente Observable
- Determinístico vs Estocástico (vs Estratégico)
- Episódico vs Secuencial
- Estático vs Dinámico (vs Semidinámico)
- Discreto vs Continuo
- Conocido vs Desconocido
- Individual vs Multiagente
- Adversarial vs Colaborativo

---
## Unidad 3 - Métodos de Búsqueda

Antes de comenzar, debemos establecer las siguientes definiciones:
- **Estado**: Conjunto de valores del ambiente en un momento dado.
- **Acción**: Una función que toma un estado y retorna otro estado, si es aplicable.

Para definir correctamente un problema, se debe tener:
- **Estado Inicial**: Estado en el cual, generalmente, el problema no está resuelto.
- **Conjunto de Posibles Acciones**: Dado un estado particular $S$, retorna el conjunto de acciones que pueden ejecutarse en $S$.
- **Modelo de Transición**: Describe el efecto de aplicar $A$ (acción) a $S$ (estado).
- **Función de costo**: Determina el costo para el modelo de transición.
- **Condición de solución**: Función que nos indica si un estado $S$ es solución.

Tenemos distintas estrategias de búsqueda. Es **completa** si encuentra una solución (de existir y ser alcanzable), y es **óptima** si encuentra la solución alcanzable con menor costo. Un estado es **expandido** cuando dentro del método de búsqueda se le han aplicado todas las acciones aplicables, es decir que está explorado. Es importante no confundir nodo con estado. Un nodo contiene un estado. De esta forma, un estado puede estar representado en diferentes nodos.

Las **búsquedas desinformadas** no tienen más información de los estados que los que otorga la definición del problema. Solo se distinguen estados goal de los que no lo son. Son poco eficientes en problemas donde podemos realizar estimaciones. Algunos algoritmos de este tipo de búsqueda son:
- BFS: expande los nodos de menor profundidad primero y encuentra la solución con menor profundidad.
- DFS: expande el nodo de mayor profundidad y suele ser de menor complejidad espacial, pero no es completo ni óptimo.
- IDDFS: aplicación de DLS donde la profundidad varía según cierto criterio.
- Costo Uniforme: expande el nodo con menor costo acumulado.

Las **búsquedas informadas** tienen más información para comparar entre dos estados cuál es "mejor". Pueden estimar cuánto les falta para solucionar el problema, y la estimación a la solución desde un estado se llama **heurística**. La idea es pensar por qué no agarramos algo del problema sobre el que estamos trabajando y hacemos algún mecanismo para no recorrer estados que no van a llegar a una solución. Algunos de ellos son:
- Greedy: Se comienza con el nodo raíz y se expande, y de los recién expandidos se calcula $h$. Luego, se toma el nodo con menor $h$ y se expande.
- A\*: Se basa en la función: $$f(n) = g(n) + h(n) \ | \ \text{costo} + \text{heurística}$$Ordena a los nodos en frontera según esta función. Si dos nodos tienen igual $f(n)$, se elige el nodo con menor $h(n)$.

Una heurística es **admisible** si nunca sobreestima el costo real ($h(e) \leq$ costo a la solución, para todo $e$). La heurística **perfecta** (que estima el costo real) se denomina heurística estrella: $h^*(n)$.

Definimos un algoritmo de búsqueda genérico de la siguiente forma. Dados un árbol de búsqueda $\text{Tr}$, un conjunto frontera $\text{Fr}$ y un conjunto de nodos explorados $\text{Exp}$, el procedimiento es:
1. Crear $\text{Tr}$, $\text{Fr}$ (y $\text{Exp}$) inicialmente vacíos.
2. Insertar nodo inicial $n_0$ en $\text{Tr}$ y $\text{Fr}$.
3. Mientras $\text{Fr}$ no esté vacía...
	1. Extraer primer nodo de $\text{Fr}$ $\Rightarrow$ Nodo $n$
	2. Si es goal: Devolver la solución, formada por el arco entre la raíz $n_0$, y el nodo $n$ en $\text{Tr}$. Termina Algoritmo.
	3. Expandir el nodo $n$, generando los sucesores. Ingresar dichos sucesores en $\text{Fr}$ y colocarlos en $\text{Tr}$ como nodos sucesores de $n$. Agregar $n$ a $\text{Exp}$.
4. Reordenar $\text{Fr}$ según un criterio dado (depende del método de búsqueda).
5. Ir al Paso 3. Si $\text{Fr}$ está vacía en el Paso 3, no existe solución alcanzable.

>[!INFO] Cuándo Usarlos
>Los métodos de búsqueda son particularmente efectivos para resolver problemas que pueden modelarse mediante un conjunto de estados concretos y acciones que permiten transicionar entre ellos, donde el objetivo es encontrar una secuencia de pasos que lleve desde un estado inicial hasta una solución óptima. Estos métodos son fundamentales cuando se busca optimizar el costo de una solución, ya sea minimizando el uso de recursos, el tiempo de procesamiento o la cantidad de acciones necesarias.

---
## Unidad 4 - Algoritmos de Mejoramiento Iterativo

Un **algoritmo de mejoramiento iterativo** parte de una solución y busca (mediante perturbaciones a una solución inicial) una solución mejor en cada paso. El propio algoritmo es el encargado de ir mejorando la solución y lo hace en cada paso, no en cada corrida.

**Hill Climbing** es un algoritmo de mejoramiento iterativo que mantiene una sola solución actual y la va mejorando con cambios pequeños. Se parte de una solución candidata $s$ y, en cada paso, se miran sus vecinos (soluciones obtenibles con un cambio pequeño) y se mueve al vecino que mejora el valor de una función de evaluación $f(s)$.
- **Simple Hill Climbing**: Elige la primera solución de la frontera con mejor valuación que el estado actual.
- **Steepest Hill Climbing**: siempre elige la solución con la mejor valuación de toda la frontera.
- **Stochastic Hill Climbing**: Elige al azar una solución de la frontera y, en base a que tan buena es, decide si moverse o elegir otra.

**Simulated Annealing** es una variante de Hill Climbing pensada para evitar quedar atrapado en máximos locales. La idea central es que, además de aceptar movimientos que mejoran $f(s)$, a veces también acepta movimientos que empeoran (bajar en el gráfico), pero lo hace de manera controlada: al principio es "más permisivo" y con el tiempo se vuelve "más estricto".

**Beam Search** es una estrategia de búsqueda que, en vez de seguir una sola solución como Hill Climbing, mantiene varios candidatos a la vez. En cada iteración, expande esos candidatos generando sucesores, evalúa qué tan buenos son con una función $f(s)$, y se queda solo con los $k$ mejores para continuar al siguiente paso. Ese $k$ es el beam width. **Stochastic Beam Search** selecciona los $k$ con una probabilidad proporcional a su valoración $f(s)$.

>[!INFO] Cuándo Usarlos
>Conviene utilizar estos algoritmos en problemas donde el espacio de estados es excesivamente grande o incluso infinito, lo que hace que realizar un barrido completo del árbol de búsqueda sea computacionalmente inviable. Son especialmente efectivos cuando se opera bajo restricciones de memoria, ya que su consumo de recursos es muy bajo al no requerir el almacenamiento de rutas exploradas. Resultan apropiados para escenarios donde no interesa encontrar un camino específico hacia una meta, sino maximizar o minimizar una función de evaluación que determine qué tan buena es una configuración particular entre una gran cantidad de variables.

---
## Unidad 5 - Aprendizaje por Refuerzo

El **aprendizaje por refuerzo** es un tipo de aprendizaje automático donde el modelo aprende a partir de la interacción con un entorno: un agente toma acciones, el entorno cambia y el agente recibe una recompensa (o castigo). El objetivo es aprender una política de decisiones que maximice la recompensa total a largo plazo, como en juegos, robótica o control.

En cada instante $t$, el agente observa el estado $S_t$, que resume "cómo está" la situación actual (por ejemplo, la posición en un juego o las variables de un sistema). Con esa información, elige una acción $A_t$ y la ejecuta sobre el entorno. Luego, el entorno responde con dos cosas: un nuevo estado $S_{t+1}$, que refleja cómo cambió la situación, y una recompensa $R_{t+1}$, que es una señal numérica de qué tan buena fue esa acción en ese contexto.

>[!WARNING] Cuidado
>La recompensa puede ser "engañosa" a corto plazo: a veces conviene aceptar una recompensa menor ahora para lograr una mayor después. Por eso el agente necesita explorar y aprender regularidades del entorno, estimando qué consecuencias tienen sus acciones a futuro, y no simplemente repetir lo que dio buen resultado una sola vez.

Un **Proceso de Decisión de Markov (MDP)** es el modelo matemático estándar para describir problemas de decisión secuenciales en aprendizaje por refuerzo. Se define como $(S,A,R,p,\gamma)$:
- $S$: conjunto finito de estados posibles del entorno.
- $A$ es el conjunto finito de acciones que el agente puede tomar.
- $R$: conjunto (finito) de recompensas posibles.
- $p$: es la probabilidad conjunta: $p(s',r|s,a)$. Significa: estando en $s$ y haciendo $a$, cuál es la probabilidad de terminar en el estado siguiente $s'$ y recibir recompensa $r$.
- $\gamma\in[0,1]$: factor de descuento. Controla cuánto valen las recompensas futuras respecto de las inmediatas.
	- $\gamma\approx 0$: agente cortoplacista.
	- $\gamma\approx 1$: agente previsor, planifica más a largo plazo.

>[!TIP] Propiedad de Markov
>Establece que para predecir lo que pasa después, solo importa el estado actual y la acción actual, no toda la historia previa.

El agente toma decisiones siguiendo una **política**, una regla que, dado el estado actual, asigna una probabilidad a cada acción posible.
$$\pi : \mathcal{S} \times \mathcal{A} \rightarrow [0, 1] \qquad \sum_{a \in \mathcal{A}} \pi(a \mid s) = 1 \quad \forall s \in \mathcal{S}$$
La idea de la **Generalized Policy Iteration (GPI)** es que siempre se alterna entre dos procesos que se retroalimentan. En evaluación, se toma una política $\pi$ fija y se calcula qué tan buena es ($v_\pi$: valor por estado o $q_\pi$: valor por estado–acción). Luego viene la actualización: usando $v_\pi$ o $q_\pi$, se construye una política nueva $\pi'$ que sea mejor que la anterior, típicamente eligiendo en cada estado la acción que maximiza el valor esperado.

En **programación dinámica** aplicada a MDPs se parte de que la dinámica del entorno es completamente conocida. Eso significa que, para cualquier estado y acción, se conoce la distribución de probabilidad de los posibles estados siguientes y recompensas. Con ese modelo explícito, no hace falta aprender por prueba y error; se puede calcular de forma exacta qué conviene hacer mediante expectativas.

La idea de **Monte Carlo** en aprendizaje por refuerzo es aprender valores (típicamente $Q(s,a)$ o $V(s)$) mirando episodios completos: el agente ejecuta una política $\pi$, observa la secuencia de estados, acciones y recompensas, y con eso estima qué tan buena fue cada decisión en promedio. Como no se conoce el "valor esperado" teórico, se usa el retorno real como una muestra; repitiendo muchos episodios, el promedio de esos retornos converge al valor esperado gracias a la **ley de los grandes números**.

**Q-Learning** propone aprender valores de acción $Q(s,a)$ sin tener que esperar a que termine un episodio. La idea es que el agente, mientras interactúa, actualiza su estimación en cada paso usando la información disponible hasta ese momento. En lugar de calcular el retorno completo $G_t$ mirando todo el futuro (como en Monte Carlo), usa una aproximación "de un paso" que combina recompensa inmediata y una estimación del mejor futuro posible. Notemos que aprende con un objetivo que también está siendo aprendido, lo cual baja la varianza respecto de Monte Carlo pero introduce sesgo, y puede generar inestabilidad si no se maneja bien.

>[!INFO] Cuándo Usarlo
>El aprendizaje por refuerzo resulta fundamental en problemas de toma de decisiones secuenciales donde no se dispone de un conjunto de datos etiquetados con la respuesta correcta, sino que el sistema debe aprender a través de la interacción directa con un entorno. Su uso es especialmente efectivo cuando la señal de aprendizaje consiste en una recompensa o castigo que puede ser demorada, lo que obliga al agente a evaluar no solo el beneficio inmediato, sino el impacto acumulado de sus acciones a futuro para maximizar su rendimiento a largo plazo

---
## Unidad 6 - Algoritmos Genéticos

Un **algoritmo genético** se entiende como un método de optimización y adaptabilidad inspirado en la selección natural. En vez de construir un plan exacto para llegar a una meta, se trabaja con una función de aptitud que mide qué tan buena es cada solución, y se intenta mejorar esa aptitud a lo largo del tiempo. La mecánica se organiza en **generaciones**. Se parte de una población inicial de soluciones y luego se repite un ciclo.

La primera componente de estos algoritmos es el **genotipo**, que define cómo se codifican las soluciones. Está conformado por el **locus** (posición donde se guarda un gen/atributo), el **cromosoma** (representación completa de una solución candidata), el **fenotipo** (solución interpretada en el dominio real) y los **alelos** (valores posibles que puede tomar un locus).

La **población inicial** es el punto de partida de un algoritmo genético: un conjunto de soluciones candidatas que el método va a ir mejorando generación tras generación. Esa población tiene un tamaño $N$. Un $N$ más grande suele dar más cobertura del espacio de búsqueda, pero también aumenta el costo computacional porque hay que evaluar más individuos.

La **función de fitness o aptitud** es una función de evaluación de los individuos. Representa que tan bien está un individuo en la evaluación del problema. Se define:
$$p(i) = \frac{f(i)}{\sum_{j=1}^{N} f(j)} \qquad f(i) : \text{Fitness}$$

La **selección** define quiénes pasan a reproducirse o a sobrevivir hacia la próxima generación. Busca favorecer a los individuos con mayor aptitud para que la población mejore, pero además mantener algo de diversidad. El **crossover (cruza)** es el operador que toma dos padres, los empareja y recombina sus genes para producir hijos. Los cruces de uno/dos puntos tienden a preservar bloques contiguos de genes (lo que a veces es bueno si esos bloques funcionan bien juntos). En el cruce uniforme, como cada gen se elige casi independientemente, se rompen esos bloques con facilidad; eso aumenta exploración y diversidad, pero también puede destruir combinaciones de genes que eran valiosas como conjunto.

Se define **mutación** como una variación en la información genética que se almacena en el cromosoma. Para que la mutación sea más eficiente, una correcta arquitectura y separación de genes es necesaria. La correcta configuración es esencial para evitar una convergencia prematura. Algunas de las causas son:
- Una presión de selección muy alta.
- Una probabilidad de mutación muy baja.
- Un tamaño de población muy escaso.

La **supervivencia** en algoritmos genéticos es el mecanismo que define qué individuos pasan a formar parte de la siguiente generación después de haber evaluado aptitudes y generado descendencia mediante cruza y mutación. La **brecha generacional** es un parámetro $G\in[0,1]$ que indica qué fracción de la población se renueva en cada generación.

Los **criterios de corte** son las reglas que determinan cuándo dejar de iterar en un algoritmo genético. Como estos métodos no garantizan encontrar el óptimo global, en la práctica se necesita una condición clara para frenar. Un **esquema** es una forma de describir un patrón parcial que comparten varios cromosomas: en vez de fijar todos los genes, se fijan solo algunas posiciones y se deja el resto como "comodines". El **orden de un esquema** mide cuánta información fija contiene ese patrón. Se define como la longitud del esquema menos la cantidad de comodines.

>[!INFO] Cuándo Usarlos
>Conviene usar algoritmos genéticos en problemas de optimización compleja con espacios de búsqueda masivos donde los métodos deterministas resultan ineficientes. Son ideales cuando existen múltiples óptimos locales, ya que el uso de una población y la mutación permiten explorar diversas regiones en paralelo y escapar de estancamientos. También son recomendables para problemas que requieren adaptabilidad ante cambios en el tiempo o que permiten paralelismo masivo al evaluar soluciones de forma independiente.

---
## Unidad 7 - Aprendizaje Automático

El **aprendizaje automático** se define bajo un enfoque libre de modelo como la capacidad de determinar el mapeo o la relación funcional entre un conjunto de entradas $X$ y sus respectivas salidas $Y$. El objetivo es que, mediante la observación de datos, el sistema logre configurar una serie de parámetros de manera que pueda predecir o clasificar correctamente nuevas entradas basándose en patrones identificados previamente.

Este ajuste de parámetros se lleva a cabo a través de un **proceso de optimización**, el cual busca encontrar la configuración interna que minimice la diferencia entre la salida predicha y la salida real. El problema básico de la optimización es encontrar la combinación de los parámetros para una función que hacen que esta sea lo más grande o más chica posible.

El **procedimiento general de optimización** es un proceso iterativo diseñado para aproximarse de manera sucesiva al valor mínimo de una función de costo. El algoritmo comienza en un punto inicial $x_k$ , que actúa como la posición actual en el espacio de búsqueda. A partir de este punto, el sistema debe determinar una dirección de movimiento $d_k$ que apunte hacia una zona de menor costo y calcular una longitud de paso $\alpha_k$, la cual define qué tan grande será el desplazamiento en esa dirección. Esta elección es crítica, ya que una dirección incorrecta o un paso excesivamente largo pueden alejar al sistema del objetivo o causar inestabilidad en la convergencia. La actualización del sistema se realiza mediante la regla matemática $x_{k+1} = x_k + \alpha_kd_k$, donde el nuevo punto se convierte en la base para la siguiente iteración. Este ciclo se repite hasta que el algoritmo alcanza un criterio de parada.

La **tasa de aprendizaje (o learning rate)** es un parámetro que determina qué tan grande es el paso que damos en la dirección seleccionada hacia el mínimo.
- Si $\alpha_k$ es demasiado grande: El algoritmo da pasos gigantes. Esto puede provocar que "salte" por encima del mínimo, oscile de un lado a otro e incluso diverja.
- Si $\alpha_k$ es demasiado pequeño: El algoritmo avanza de forma extremadamente lenta y requerirá una enorme cantidad de iteraciones y tiempo de cómputo.

El **método del gradiente descendiente** es una técnica de optimización de primer orden muy importante en el entrenamiento de modelos de inteligencia artificial. Su principio se basa en que el gradiente de una función, $\nabla f(x_k)$, señala la dirección de máximo crecimiento en un punto determinado. Por lo tanto, para minimizar una función de costo, el algoritmo debe moverse en el sentido opuesto al gradiente, lo que se define formalmente como la **dirección de búsqueda** $d_k =-\nabla f(x_k)$. Este desplazamiento asegura que, en cada iteración, el sistema baje por la pendiente más pronunciada hacia el valor mínimo.

El **método del gradiente descendiente con momentum** introduce un término regularizador que consiste en tomar la dirección de descenso como una combinación lineal entre el gradiente actual y las direcciones calculadas en pasos anteriores. Al incorporar esta "memoria" del movimiento, el sistema logra amortiguar los cambios bruscos de dirección y acelerar la convergencia en el sentido correcto.

Para transformar un problema de aprendizaje en una tarea de optimización técnica, es fundamental establecer una métrica que cuantifique la discrepancia entre las $p$ observaciones de entrenamiento y nuestra función aproximada $g(\cdot)$, definiendo así el error acumulado que el algoritmo deberá minimizar.

El **Gradiente Descendiente Estocástico** es un método orientado a funciones de error. En términos matemáticos, el estimador del gradiente es el promedio de los gradientes individuales de cada observación del conjunto de entrenamiento, lo cual representa la dirección ideal para reducir el error total. $\frac{1}{p} \sum_{\mu=1}^{p} \nabla_w E(\xi^\mu, \mathbf{w}^t)$ es un estimador de la esperanza del gradiente, dado un conjunto de entrenamiento. La diferencia con el método de gradiente descendiente es que en el Estocástico, solamente una parte de los datos se utiliza para calcular la dirección de descenso en cada paso.

---
## Unidad 8 - Redes Neuronales

Una **red neuronal** es un tipo de algoritmo de aprendizaje automático que está modelado según la estructura y función del cerebro humano. Consiste en una gran cantidad de nodos de procesamiento interconectados (neuronas) que trabajan juntos para procesar y analizar datos. Cada neurona recibe uno o más inputs, los procesa utilizando un conjunto de pesos aprendidos y produce una salida que se transmite a otras neuronas en la red.

El modelo del **perceptrón** se inspira en las neuronas del mundo real.
```tikz
\definecolor{azul}{HTML}{2D71A6}
\definecolor{gris}{HTML}{767A83}
\begin{document}
\begin{tikzpicture}[
  >=stealth,
  guia/.style={gris, thin, dashed},
  mueve/.style={->, semithick},
  nodo/.style={draw=#1, semithick, circle, fill=#1, fill opacity=0.25, text opacity=1, minimum size=0.9cm, inner sep=1pt},
  flecha/.style={->, gris, semithick}
]
\node[nodo=azul, minimum size=2.9cm] (n) at (0,0) {$\displaystyle h = \sum_{i=1}^{3} x_i \cdot w_i$};
% Entradas
\node[left, font=\small] at (-3.4,1.7) {$x_1$};
\draw[semithick] (-3.4,1.7) -- node[above, pos=0.4, font=\small] {$w_1$} (n);
\node[left, font=\small] at (-3.4,0) {$x_2$};
\draw[semithick] (-3.4,0) -- node[above, pos=0.4, font=\small] {$w_2$} (n);
\node[left, font=\small] at (-3.4,-1.7) {$x_3$};
\draw[semithick] (-3.4,-1.7) -- node[above, pos=0.4, font=\small] {$w_3$} (n);
\draw[mueve] (n) -- node[above, pos=0.55, font=\small] {$O$} (3.6,0);
\node[font=\small] at (2.1,1.7) {$\theta(h - u)$};
\draw[guia] (1.15,0.9) -- (1.7,1.4);
% Nombres
\node[font=\small] at (-3.6,-2.9) {Entradas};
\node[font=\small] at (-1.2,-2.6) {Pesos sin\'apticos};
\node[font=\small] at (-0.9,2.6) {Estado de excitaci\'on};
\node[font=\small] at (2.9,2.9) {Funci\'on de activaci\'on};
\node[font=\small] at (4,1.7) {Umbral};
\node[font=\small] at (3.2,-1.3) {Salida de la neurona};
\draw[flecha] (-3.6,-2.65) -- (-3.6,-2);
\draw[flecha] (-1.6,-2.35) -- (-2.25,-1.25);
\draw[flecha] (-0.9,2.35) -- (-0.95,0.35);
\draw[flecha] (2.6,2.65) -- (1.75,1.98);
\draw[flecha] (3.45,1.7) -- (2.8,1.7);
\draw[flecha] (3,-1.05) -- (2.75,-0.1);
\end{tikzpicture}
\end{document}
```

La **función de activación** va a determinar si se dispara el estímulo o no, evaluando la suma ponderada de las entradas de la neurona y transformándola en una salida que indica el grado de activación.
$$\begin{aligned} O &= \theta\left(\sum_{i=1}^{n} x_i w_i - u\right) \\[2ex] \theta(x) &= \begin{cases} 1 & x \ge 0 \\[2ex] 0 & \text{en otro caso} \end{cases} \end{aligned}$$

El **hiperplano de separación** es una frontera geométrica fundamental en los modelos de clasificación, como el perceptrón, cuya función principal es dividir un conjunto de datos en dos clases distintas. El mecanismo de clasificación opera mediante la proyección de los datos sobre el vector de pesos, que es perpendicular a este hiperplano. Matemáticamente, el modelo calcula una combinación lineal de las entradas ($x$) multiplicadas por sus respectivos pesos sinápticos ($w$), sumando además un término de umbral o bias ($w_0$). Si el resultado de esta proyección es positivo, el dato se asigna a una clase; si la proyección es negativa, se asigna a la clase opuesta.

El **Perceptrón Simple (Escalón)** sirve exclusivamente para resolver problemas de clasificación binaria que sean linealmente separables. Su función es encontrar un hiperplano que divida perfectamente dos clases de datos.

El **aprendizaje** refiere al proceso de entrenar un perceptrón sobre un conjunto de datos, con el objetivo de minimizar el error o la función de costo de la red sobre las entradas del conjunto de datos. La **generalización** refiere a la habilidad del perceptrón de desempeñarse correctamente sobre datos que no fueron alimentados durante el entrenamiento.

El **Perceptrón Simple Lineal** representa una evolución del modelo básico diseñada para problemas donde el objetivo no es separar categorías, sino realizar una regresión o ajuste de datos. En este esquema, ya no se busca una frontera que divida clases, sino encontrar los valores de los pesos ($w$) que definan un hiperplano capaz de ajustarse lo mejor posible a la distribución de los puntos en el espacio. La diferencia fundamental respecto al perceptrón tradicional radica en su función de activación, que en este caso es la función identidad. Esto implica que la salida de la neurona ya no es binaria (1 o -1), sino que puede tomar cualquier valor dentro de los números reales.
$$
O(h) = \theta(h(x)) = \displaystyle\sum_{i=1}^{n} x_i \cdot w_i + w_0
$$
La diferencia fundamental respecto al perceptrón tradicional radica en su función de activación, que en este caso es la función identidad. Esto implica que la salida de la neurona ya no es binaria (1 o -1), sino que puede tomar cualquier valor dentro de los números reales. Para entrenar este modelo, se define una función de error cuadrático que mide la discrepancia entre la salida real y la esperada; el objetivo del aprendizaje es minimizar este error acumulado. Para lograr este ajuste, se aplica un procedimiento de optimización basado en el descenso del gradiente, donde los pesos se actualizan de manera iterativa. La regla de actualización calcula la variación de cada peso en función de la tasa de aprendizaje, la entrada recibida y el error detectado.
$$\begin{gathered}E(O) = \frac{1}{2} \sum_{\mu=0}^{p-1} (\zeta^{\mu} - O^{\mu})^2 \\[2ex] \Delta w = -\eta \frac{\partial E}{\partial w} = \eta(\zeta^{\mu} - O^{\mu})\theta'(h)x^{\mu} \end{gathered}$$

El **Perceptrón Simple No Lineal** se utiliza en escenarios donde no es posible ajustar los datos mediante una línea recta, requiriendo en su lugar el uso de una función de naturaleza no lineal. La diferencia fundamental con respecto al modelo lineal radica en el cambio de la función de activación, sustituyendo la identidad por funciones de tipo sigmoideo, como la tangente hiperbólica (tanh) o la función logística. La regla de actualización de los pesos sinápticos se ajusta para incluir la derivada de la función de activación elegida. Esto permite que el entrenamiento siga siendo un proceso iterativo basado en el descenso del gradiente, con la ventaja de que el sistema puede emplear cualquier función de activación siempre y cuando sea derivable.
$$\begin{gathered}
O = \theta\left( \sum_{i=0}^{n} x_i \cdot w_i \right) \qquad \begin{array}{ll} \theta(x) = \tanh(\beta x) & \text{Im} = (-1, 1) \\[2ex] \theta(x) = \frac{1}{1+e^{-2\beta x}} & \text{Im} = (0, 1) \end{array} \\[2ex]
\Delta w = -\eta \frac{\partial E}{\partial w} = \eta \displaystyle\sum_{\mu=0}^{p-1} (\zeta^{\mu} - O^{\mu}) \theta'(h) x^{\mu}
\end{gathered}
$$

El **Perceptrón Multicapa (MLP)** permite resolver problemas que no son linealmente separables. Su concepto fundamental se basa en la combinación de múltiples neuronas organizadas en capas, donde la suma de sus funciones individuales permite representar y aproximar comportamientos complejos que un perceptrón simple no podría abordar por sí solo. El **Teorema de Aproximación Universal** establece que una red neuronal con al menos una capa oculta, que contenga un número finito de neuronas y funciones de activación no lineales (como sigmoide o ReLU), puede aproximar cualquier función continua con alta precisión.

El procesamiento de la información ocurre mediante un mecanismo llamado **feed-forward pass**, en el cual los datos viajan desde la entrada a través de las capas intermedias hasta generar un resultado final. Para que la red aprenda, se requiere minimizar una función de error ajustando los pesos sinápticos en la dirección opuesta al gradiente. Es aquí donde toma relevancia el **backpropagation**, un algoritmo que permite calcular de manera eficiente el gradiente del error respecto a cada peso de la red, incluso en las capas ocultas donde no se dispone de un valor esperado ($\zeta$) directo. Su fundamento es la regla de la cadena del cálculo diferencial: dado que el error de la red depende de la salida, que a su vez depende de las capas ocultas, que a su vez dependen de los pesos, es posible descomponer esa dependencia en un producto de derivadas parciales y así "repartir" el error hacia atrás, capa por capa.

Ahora, tenemos que ver de qué manera podemos medir el desempeño de nuestro modelo. La **Matriz de Confusión** es una tabla que permite evaluar el desempeño de un algoritmo de clasificación.

|                    | **Predicción positiva** | **Predicción negativa** |
| :----------------: | :---------------------: | :---------------------: |
| **Real positivo** |   TP (True Positive)    |   FN (False Negative)   |
| **Real negativo** |   FP (False Positive)   |   TN (True Negative)    |

Notemos que vamos a querer maximizar la diagonal de la matriz, porque son los casos donde se detectan correctamente los positivos y negativos verdaderos. Para evaluar la clasificación, existen una serie de métricas estándar que ya están definidas, como por ejemplo Accuracy ($\frac{\text{TP}+\text{TN}}{\text{TP}+\text{TN}+\text{FN}+\text{FP}}$) o Precision ($\frac{\text{TP}}{\text{TP}+\text{FP}}$).

El **underfitting** ocurre cuando un modelo es demasiado simple para capturar la estructura subyacente de los datos, como una línea recta intentando explicar un patrón que claramente es ondulado. En este estado, el modelo presenta un sesgo (bias) alto, lo que significa que ni siquiera logra aprender bien del dataset de entrenamiento y, por lo tanto, tendrá un desempeño pobre tanto en la práctica como con datos nuevos.

El **overfitting** es el problema opuesto, donde el modelo es tan complejo que, en lugar de aprender el patrón general, termina "memorizando" el ruido y las fluctuaciones aleatorias del dataset de entrenamiento. El gran riesgo aquí es que el modelo pierde su capacidad de generalización; cuando se le presenten datos nuevos, que no estaban en el dataset, fallará porque aprendió detalles irrelevantes en lugar de la tendencia real.
![[Pasted image 20260712202352.png|center|349]]
El overfitting puede deberse a diversos factores:
- Conjunto de datos de entrenamiento no balanceado.
- Pocos registros en el conjunto de entrenamiento.
- Conjunto de datos de entrenamiento con mucho ruido.

Como resumen, podemos tomar los siguientes casos:
```tikz
\definecolor{naranja}{HTML}{CE8038}
\definecolor{verde}{HTML}{327D4C}
\definecolor{violeta}{HTML}{9780C8}
\definecolor{gris}{HTML}{767A83}
\begin{document}
\begin{tikzpicture}[
  >=stealth,
  caja/.style={draw=#1, semithick, fill=#1, fill opacity=0.25, text opacity=1, rounded corners=2pt, align=center, font=\small},
  flecha/.style={->, gris, semithick}
]
\node[caja=gris, minimum width=3cm, minimum height=1.1cm] (a) at (0,0) {Error alto en\\training set};
\node[caja=gris, minimum width=3cm, minimum height=1.1cm] (b) at (0,-2.1) {Error alto en\\testing set};
\node[caja=naranja, minimum width=2.8cm, minimum height=0.9cm] (u) at (5,0) {Underfitting};
\node[caja=violeta, minimum width=2.8cm, minimum height=0.9cm] (o) at (5,-2.1) {Overfitting};
\node[caja=verde, minimum width=3cm, minimum height=0.9cm] (m) at (0,-4.1) {Buen modelo};
\draw[flecha] (a) -- node[above, black, font=\small] {S\'{\i}} (u);
\draw[flecha] (b) -- node[above, black, font=\small] {S\'{\i}} (o);
\draw[flecha] (a) -- node[right, black, font=\small] {No} (b);
\draw[flecha] (b) -- node[right, black, font=\small] {No} (m);
\end{tikzpicture}
\end{document}
```

Una de las cosas a realizar antes de entrenar, es un procesamiento de los datos donde se suele realizar una **normalización**. Una técnica es **feature scaling**, que consiste en escalar la data en un intervalo $[a;b]$. Otra opción es **estandarizar**, que consiste en tomar las variables del conjunto $P=\{X_1,\dots, X_p\}$ y calcular los siguientes estadísticos unidimensionales. Cada $X_i$ tiene $n$ registros.

|                              MEDIA                               |                         DESVÍO ESTÁNDAR                         |                VARIABLE ESTANDARIZADA                |
| :--------------------------------------------------------------: | :-------------------------------------------------------------: | :--------------------------------------------------: |
| $\overline{X}_i = \frac{1}{n} \displaystyle\sum_{j=1}^{n} X_i^j$ | $s_i = \sqrt{\frac{1}{n} \displaystyle\sum_{j=1}^{n} (X_i^j - \overline{X}_i)^2}$ | $\widetilde{X}_i = \frac{X_i - \overline{X}_i}{s_i}$ |

Sirve por ejemplo cuando se tienen unidades o magnitudes diferentes en distintas variables.

La **regularización** es un conjunto de técnicas diseñadas para reducir el error de test (o validación). La **Brecha de Generalización** es la distancia vertical entre ambas curvas. Si la brecha es pequeña, indica que el modelo se comportará de forma similar con datos nuevos que con los de entrenamiento. Si la brecha es grande, es el síntoma claro de Overfitting. El **Punto Óptimo de Capacidad** es el momento exacto en el que el modelo ha dejado de ser demasiado simple (bajo sesgo), pero aún no ha empezado a volverse "paranoico" con el ruido de los datos (baja varianza).

**Data Augmentation** es un conjunto de técnicas utilizadas para incrementar artificialmente el tamaño y la diversidad de un conjunto de datos de entrenamiento sin necesidad de recolectar datos nuevos reales. **L2 Penalty Norm / Weight Decay** es otra técnica de regularización fundamental que consiste en modificar la función de costo original ($E$) agregándole un término que "castiga" a los pesos grandes.

---
## Unidad 9 - Aprendizaje No Supervisado

En el **aprendizaje no supervisado**, la variable de respuesta no es información disponible. Para saber si los resultados que obtenemos son significativos, se construyen modelos de predicción, que constan de estrategias para obtener características o patrones y sacar conclusiones. Resuelve los siguientes problemas:
- **Clustering**: agrupar observaciones de forma tal que el grado de similitud entre miembros de un mismo grupo sea lo más fuerte posible.
- **Asociación**: encontrar relaciones entre los atributos del conjunto de datos.
- **Reducción de la Dimensionalidad**: proyecta el conjunto de datos en un espacio menor, dejando de lado las características menos relevantes.

La **Red de Kohonen** es una grilla bidimensional ($k\times k$) de una sola capa donde cada neurona se conecta a toda la entrada, con sí misma y con neuronas vecinas en un radio $R$. Funciona mediante competencia: para cada dato de entrada, la neurona con los pesos más similares (ganadora) se activa y las demás se anulan. Esto permite agrupar y clasificar de forma no supervisada los datos similares en las mismas regiones de la grilla.
![[Pasted image 20260712213255.png|center|292]]


El objetivo del método de **Principal Component Analysis (PCA)** es eliminar la redundancia en variables muy correlacionadas de un conjunto de datos. La idea es transformar el conjunto de variables original en otro conjunto que tendrá variables que son combinaciones lineales de las anteriores pero no están correlacionadas entre sí. Se deben **estandarizar** las variables cuando calculamos las componentes principales para que los valores numéricos de las variables originales serán comparables.

**Oja** demostró que si se toma un perceptrón simple y se ignora el valor esperado $\zeta^{\mu}$, el vector de pesos resultante $w^{\text{final}}$ sería un punto sobre la dirección de máxima variación de los datos (la primer componente principal). Pero el problema es que no converge porque el $\Delta w$ va aumentando en cada paso y se hace tan grande que produce que el algoritmo sea inestable. Para solucionarlo, propuso normalizar los pesos ($\Vert w \Vert = 1$) en cada paso:
$$\Delta w_i = \eta (O x_i - O^2 w_i)$$
El término negativo ($-O^2 w_i$) actúa como un "freno" que evita que los pesos exploten. Gracias a esto, el algoritmo se estabiliza y los pesos terminan convergiendo al autovector con mayor autovalor, que es justamente la dirección de la primera componente principal.

La **Regla de Sanger** es una extensión de la regla de Oja. Mientras que esta última permite extraer únicamente la primera componente principal, la regla de Sanger utiliza un mecanismo de ortogonalización que permite a una red de múltiples neuronas extraer de forma ordenada las primeras $k$ componentes principales (PCA) de los datos.

El **Modelo de Hopfield** es una red recurrente y simétrica de neuronas binarias ($-1$ o $1$) completamente interconectadas, excepto consigo mismas ($w_{ii} = 0$, $w_{ij} = w_{ji}$). Funciona como una **memoria asociativa**: manteniendo la matriz de pesos $W$ fija, la red actualiza dinámicamente el estado de sus neuronas a partir de un patrón de entrada ruidoso hasta estabilizarse y converger en el patrón almacenado que más se le parece. Dados los patrones almacenados $\xi^\mu$, $\mu = 1, \dots, p$, presentamos un nuevo patrón $\zeta$. Como dijimos, queremos encontrar el patrón almacenado más cercano a $\zeta$ (usando redes neuronales).

Hopfield demostró que su red está asociada a una **Función de Energía**, dada por:
$$H = -\frac{1}{2} \sum_{i,j} w_{ij}S_iS_j$$
Y que los mínimos locales de esta función son los patrones almacenados. Con esto, podemos tomar una propiedad central de una Función de Energía, que es que siempre decrece (o permanece constante) cuando el sistema evoluciona

Sin embargo, el modelo presenta tres limitaciones clave: su capacidad de almacenamiento está acotada al $15\%$ del número de neuronas ($p \le 0{,}15N$), los patrones a guardar deben ser relativamente ortogonales para no interferir entre sí, y su función de energía puede contener estados espurios (mínimos locales que no son patrones reales) en los que la red puede quedar atrapada.

---
## Unidad 10 - Deep Learning

**Deep Learning** es un desarrollo de ciencias de la computación, pero a la vez muy interdisciplinario, con bases biomiméticas que utiliza una estructura jerárquica aglomerativa. En concreto es una tecnología revolucionaria que hoy está en el núcleo y centro de la frontera digital y que se caracteriza por haber logrado avance en áreas como Computer Vision, Natural Language Processing (NLP) y Speech Recognition. El área actual de Deep Learning está caracterizada por cuatro pilares:
- Deep, Profundidad: Múltiples Niveles de Composición.
- Feature Learning: Aprendizaje de la Representación.
- Datasets masivos y estandarizados.
- GPUs, Graphic Processing Units, hardware especializado para el procesamiento paralelo de multiplicación de matrices.

El primer pilar del Deep Learning (la Profundidad o Múltiples Niveles de Composición) conecta con el problema de la dimensionalidad al proponer una estructura jerárquica aglomerativa que, en lugar de intentar resolver el problema en una sola capa plana, aprende representaciones intermedias capa por capa. Esta profundidad permite que la red capture patrones basados en la localidad a diferentes escalas e invarianza a las traslaciones, logrando navegar eficientemente por el hiperespacio al descomponer la complejidad en piezas manejables y composicionales, algo que los modelos simples no pueden procesar en dimensiones tan altas.

El **problema fundamental de las redes neuronales** consiste en lo siguiente: cuando se aplica el algoritmo de backpropagation en muchas capas, los gradientes se multiplican capa a capa. Si son chicos, terminan cayendo por fuera de la resolución computacional y se vuelven cero (vanishing gradient), y si son grandes crecen sin control (exploding gradient). En ambos casos, aparece un problema numérico.

Los **autoencoders** son arquitecturas de redes neuronales no supervisadas cuyo objetivo principal es reducir la dimensionalidad. Consta de dos redes neuronales artificiales de perceptrones multicapa, donde la salida de la primera red se conecta con la entrada de la segunda. Esta tiene la distribución invertida de neuronas en las capas y como salida tiene la misma dimensión que la entrada de la primera red. La formulación general:
- $Z = f(X) = h(XW + b)$
- $X' = g(Z) = h(ZV + p)$

La red es entrenada por cualquier método de aprendizaje que sirva para un Multi-Layer Perceptron, pero para cada patrón de entrada $X$ se pone como salida esperada el mismo patrón $X$. La red por lo tanto aprende los pesos sinápticos que generan en la salida $X'$, el mismo valor presentado a la entrada.
```tikz
\usetikzlibrary{decorations.pathreplacing}
\definecolor{azul}{HTML}{2D71A6}
\definecolor{naranja}{HTML}{CE8038}
\definecolor{gris}{HTML}{767A83}
\begin{document}
\begin{tikzpicture}[
  >=stealth,
  zona/.style={fill=#1, fill opacity=0.25},
  mueve/.style={->, semithick},
  llave/.style={decorate, decoration={brace, amplitude=5pt}},
  flecha/.style={->, gris, semithick}
]
\fill[zona=azul] (1.5,-2) rectangle (9.3,2);
\draw[azul, semithick] (1.5,-2) rectangle (9.3,2);
\draw[naranja, semithick, fill=naranja, fill opacity=0.25] (4.6,-1.1) rectangle (6.2,1.1);
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (a0) at (0,2.2) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (a1) at (0,1.1) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (a2) at (0,0) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (a3) at (0,-1.1) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (a4) at (0,-2.2) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (b0) at (2.6,1.1) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (b1) at (2.6,0) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (b2) at (2.6,-1.1) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (c0) at (5.4,0.55) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (c1) at (5.4,-0.55) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (d0) at (8.2,1.1) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (d1) at (8.2,0) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (d2) at (8.2,-1.1) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (e0) at (10.8,2.2) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (e1) at (10.8,1.1) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (e2) at (10.8,0) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (e3) at (10.8,-1.1) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (e4) at (10.8,-2.2) {};
\draw[mueve] (a0) -- (b0);
\draw[mueve] (a1) -- (b0);
\draw[mueve] (a1) -- (b1);
\draw[mueve] (a2) -- (b2);
\draw[mueve] (a3) -- (b1);
\draw[mueve] (a4) -- (b0);
\draw[mueve] (b0) -- (c1);
\draw[mueve] (b1) -- (c0);
\draw[mueve] (b1) -- (c1);
\draw[mueve] (b2) -- (c0);
\draw[mueve] (c0) -- (d0);
\draw[mueve] (c0) -- (d2);
\draw[mueve] (c1) -- (d0);
\draw[mueve] (c1) -- (d1);
\draw[mueve] (c1) -- (d2);
\draw[mueve] (d0) -- (e0);
\draw[mueve] (d0) -- (e4);
\draw[mueve] (d1) -- (e1);
\draw[mueve] (d1) -- (e2);
\draw[mueve] (d2) -- (e2);
\draw[mueve] (d2) -- (e4);
\node at (-0.8,0) {$X$};
\node at (11.6,0) {$X'$};
\node at (5.4,1.45) {$Z$};
\draw[flecha] (5.4,-1.2) -- (5.4,-2.5) node[below, black, font=\small] {Latent Code};
\draw[llave] (4,-2.15) -- (1.5,-2.15) node[midway, below=6pt, font=\small] {Encoder};
\draw[llave] (9.3,-2.15) -- (6.8,-2.15) node[midway, below=6pt, font=\small] {Decoder};
\end{tikzpicture}
\end{document}
```

Donde $L$ es la función de costo, y lo que se busca es que la entrada $X$ y la salida $X'$ sean lo más parecidas posible. Un **autoencoder lineal** se conforma por perceptrones lineales. Una vez que aprende, minimiza:
$$\begin{gathered} J = \Vert{}X - ZV^T\Vert{} \\[2ex] X \approx ZV^T \end{gathered}$$
- $X$: La matriz de datos de $n \times d$. Hay $n$ datos de dimensión $d$.
- $Z$: La salida de la capa interna del autoencoder, del código de $n \times k$.
- $V$: La matriz de pesos sinápticos asociada al decodificador de $d \times k$.

La salida del código interno $Z$ del autoencoder lineal son las salidas de las proyecciones de los datos en los componentes principales.
$$T_{PCA}(X) = X E = Z$$

>[!INFO] Uso de Autoencoders
>Una de las herramientas que proveen los autoencoders es la **identificación de outliers**. Para esto, se lo entrena con el conjunto de entrenamiento. Luego se lo somete a nuevas muestras que no necesariamente se encuentran en el conjunto. Se toma alguna medida para obtener la diferencia entre cada valor de entrada del autoencoder y los valores obtenidos en la salida.

Los **Denoising Autoencoders (DAE)** son arquitecturas que, en vez de entrenarse con los elementos obtenidos directamente del conjunto de datos, se modela el ruido, es decir, se lo caracteriza numéricamente o en general con una función de distribución de probabilidad y se agrega a los datos $X$ generando una nueva instancia $\tilde{X}$. Sin embargo, la salida que se pone en la red corresponde al dato $X$ sin alterar.

Los **Contractive Autoencoder (CAE)** agregan un término regularizador a las funciones de costo, que le resta sensibilidad a la entrada, intentando aprender representaciones más simples y crudas de los datos.
$$\Vert{}J_h(X)\Vert{}_F^2 = \sum_{ij} \left( \frac{\partial h_j(X)}{\partial X_i} \right)^2$$
Los **Sparse Autoencoder (SAE)** por otro lado, utilizan una arquitectura donde el espacio latente tiene más dimensiones que la entrada. Para lograr imponer restricciones que permitan adquirir información de la estructura de los datos, imponen un término regularizador que favorece la presencia de esparcicidad, esto es, que un número de neuronas del espacio latente estén en 0 anuladas. Los SAE se pueden utilizar para realizar **Feature Learning**, es decir para identificar caracterizaciones o transformaciones de los datos que son útiles para discriminarlos.

Una **Red Neuronal Estocástica** es un modelo capaz de representar funciones estocásticas (mapeos no determinísticos regidos por una distribución de probabilidad condicional $p(y \mid x)$) al integrar un nodo o capa de muestreo en su arquitectura. Para lograr que la red siga siendo diferenciable y se pueda entrenar mediante retropropagación, se utiliza el **truco de la reparametrización** (reparametrization trick), el cual separa la aleatoriedad del flujo de gradientes calculando el valor estocástico como $z = \epsilon \odot \Sigma(X) + \mu(X)$, donde $\epsilon$ es un ruido aleatorio independiente y la red solo aprende a predecir los parámetros de la distribución (como la media $\mu$ y la desviación estándar $\Sigma$).

Las **redes convolucionales** están basadas alrededor de la operación de convolución, y son generalmente aplicadas a procesamiento de imágenes. La idea es modificar una MLP de forma que realice una operación de convolución, de una capa a la otra. Se quiere imitar la misma idea de lo que se observa en la corteza visual, mediante la utilización de la convolución.

```tikz
\usetikzlibrary{decorations.pathreplacing}
\begin{document}
\begin{tikzpicture}[
  >=stealth,
  mueve/.style={->, semithick},
  llave/.style={decorate, decoration={brace, amplitude=5pt}}
]
% Entrada
\draw[semithick] (-3.2,-1) rectangle (-2.3,0.8);
\draw[semithick] (-3.2,0.8) -- (-2.8,1.3) -- (-1.9,1.3) -- (-2.3,0.8);
\draw[semithick] (-1.9,1.3) -- (-1.9,-0.5) -- (-2.3,-1);
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (c0) at (0.6,2.2) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (c1) at (0.6,1.1) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (c2) at (0.6,0) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (c3) at (0.6,-1.1) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (c4) at (0.6,-2.2) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (p0) at (4,2.2) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (p1) at (4,1.1) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (p2) at (4,0) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (p3) at (4,-1.1) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (p4) at (4,-2.2) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (f0) at (6.9,2.2) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (f1) at (6.9,0) {};
\node[draw, circle, minimum size=0.55cm, inner sep=0pt] (f2) at (6.9,-2.2) {};
\draw[semithick] (8.6,-2.6) rectangle (9.1,2.6);
\draw[mueve] (-1.9,0.4) -- (c0);
\draw[mueve] (-1.9,0.4) -- (c1);
\draw[mueve] (-1.9,0.4) -- (c2);
\draw[mueve] (-1.9,0.4) -- (c3);
\draw[mueve] (-1.9,0.4) -- (c4);
\draw[mueve] (c0) -- (p0);
\draw[mueve] (c0) -- (p3);
\draw[mueve] (c1) -- (p2);
\draw[mueve] (c1) -- (p4);
\draw[mueve] (c2) -- (p1);
\draw[mueve] (c2) -- (p4);
\draw[mueve] (c3) -- (p0);
\draw[mueve] (c3) -- (p1);
\draw[mueve] (c3) -- (p3);
\draw[mueve] (c4) -- (p2);
\draw[mueve] (p0) -- (f0);
\draw[mueve] (p0) -- (f1);
\draw[mueve] (p0) -- (f2);
\draw[mueve] (p1) -- (f0);
\draw[mueve] (p1) -- (f1);
\draw[mueve] (p1) -- (f2);
\draw[mueve] (p2) -- (f0);
\draw[mueve] (p2) -- (f1);
\draw[mueve] (p2) -- (f2);
\draw[mueve] (p3) -- (f0);
\draw[mueve] (p3) -- (f1);
\draw[mueve] (p3) -- (f2);
\draw[mueve] (p4) -- (f0);
\draw[mueve] (p4) -- (f1);
\draw[mueve] (p4) -- (f2);
\draw[mueve] (f0) -- (8.6,2.2);
\draw[mueve] (f1) -- (8.6,0);
\draw[mueve] (f2) -- (8.6,-2.2);
\draw[llave] (-1.75,-2.8) -- (-3.35,-2.8) node[midway, below=6pt, font=\small] {Input};
\draw[llave] (1.8,-2.8) -- (-0.6,-2.8) node[midway, below=6pt, font=\small] {Convolution Layer};
\draw[llave] (4.9,-2.8) -- (3.1,-2.8) node[midway, below=6pt, font=\small] {Pooling};
\draw[llave] (7.8,-2.8) -- (6,-2.8) node[midway, below=6pt, font=\small] {Full Layer};
\draw[llave] (9.55,-2.8) -- (8.15,-2.8) node[midway, below=6pt, font=\small] {Output};
\end{tikzpicture}
\end{document}
```
La **convolución** es una operación matemática que combina una señal o imagen de entrada con una pequeña matriz de pesos llamada **kernel o filtro**. Al deslizar este kernel sobre los datos, se realiza un promedio ponderado local que permite transformar la información para resaltar ciertos patrones, como suavizar variaciones o detectar bordes. Al aplicar esta operación en los bordes de una imagen, se utiliza un relleno de ceros (_padding_) que define el tamaño del resultado final: _valid_ (reduce el tamaño al no usar relleno), _same_ (mantiene el tamaño original agregando el relleno justo) o _full_ (agranda la salida).

La **capa de convolución** procesa una entrada tridimensional aplicando en paralelo un conjunto de filtros (kernels) cuyos pesos se comparten espacialmente, donde cada filtro debe tener la misma profundidad que la entrada para generar un único canal en el volumen de salida. Esta operación, regulada por hiperparámetros como el **stride** (tamaño del salto) y el **padding** (manejo de bordes), se combina con una función de activación no lineal, preferentemente **ReLU** ($\max(0,x)$). Se elige ReLU frente a las funciones sigmoideas porque no satura ante valores positivos grandes.
![[Pasted image 20260713131637.png|center|348]]

La **capa de pooling** es una operación fija y sin parámetros entrenables que realiza un submuestreo (downsampling) para reducir la resolución de la imagen y capturar invarianzas traslacionales. Funciona agrupando regiones locales y sintetizándolas en un único valor, comúnmente mediante MaxPooling, que selecciona el valor máximo de cada zona, lo que permite asegurar que las características visuales clave detectadas por las capas convolucionales sigan siendo relevantes en las etapas sucesivas de la red, independientemente de su posición exacta en la imagen.
```tikz
\definecolor{azul}{HTML}{2D71A6}
\definecolor{naranja}{HTML}{CE8038}
\definecolor{verde}{HTML}{327D4C}
\definecolor{rojo}{HTML}{B64E56}
\definecolor{gris}{HTML}{767A83}
\begin{document}
\begin{tikzpicture}[
  >=stealth,
  mueve/.style={->, semithick},
  celda/.style={draw, fill=#1, fill opacity=0.35, text opacity=1, inner sep=0pt, font=\small},
  flecha/.style={->, gris, semithick}
]
\node[celda=rojo, minimum width=0.85cm, minimum height=0.85cm] at (0,0) {1};
\node[celda=rojo, minimum width=0.85cm, minimum height=0.85cm] at (0.85,0) {1};
\node[celda=verde, minimum width=0.85cm, minimum height=0.85cm] at (1.7,0) {2};
\node[celda=verde, minimum width=0.85cm, minimum height=0.85cm] at (2.55,0) {4};
\node[celda=rojo, minimum width=0.85cm, minimum height=0.85cm] at (0,-0.85) {5};
\node[celda=rojo, minimum width=0.85cm, minimum height=0.85cm] at (0.85,-0.85) {6};
\node[celda=verde, minimum width=0.85cm, minimum height=0.85cm] at (1.7,-0.85) {7};
\node[celda=verde, minimum width=0.85cm, minimum height=0.85cm] at (2.55,-0.85) {8};
\node[celda=naranja, minimum width=0.85cm, minimum height=0.85cm] at (0,-1.7) {3};
\node[celda=naranja, minimum width=0.85cm, minimum height=0.85cm] at (0.85,-1.7) {2};
\node[celda=azul, minimum width=0.85cm, minimum height=0.85cm] at (1.7,-1.7) {1};
\node[celda=azul, minimum width=0.85cm, minimum height=0.85cm] at (2.55,-1.7) {0};
\node[celda=naranja, minimum width=0.85cm, minimum height=0.85cm] at (0,-2.55) {1};
\node[celda=naranja, minimum width=0.85cm, minimum height=0.85cm] at (0.85,-2.55) {2};
\node[celda=azul, minimum width=0.85cm, minimum height=0.85cm] at (1.7,-2.55) {3};
\node[celda=azul, minimum width=0.85cm, minimum height=0.85cm] at (2.55,-2.55) {4};
\node[celda=rojo, minimum width=0.85cm, minimum height=0.85cm] at (7.6,-0.85) {6};
\node[celda=verde, minimum width=0.85cm, minimum height=0.85cm] at (8.45,-0.85) {8};
\node[celda=naranja, minimum width=0.85cm, minimum height=0.85cm] at (7.6,-1.7) {3};
\node[celda=azul, minimum width=0.85cm, minimum height=0.85cm] at (8.45,-1.7) {4};
\draw[flecha] (3.4,-1.28) -- node[above, black, align=center, font=\small] {max pool con filtros\\de $2 \times 2$ y stride 2} (6.9,-1.28);
\draw[mueve] (-0.8,-3) -- (-0.8,0.4) node[left] {$x$};
\draw[mueve] (-0.4,-3.35) -- (3,-3.35) node[below] {$y$};
\end{tikzpicture}
\end{document}
```

Al final de una red convolucional, se utilizan capas densas tradicionales (MLP) con una activación **Softmax** para normalizar las salidas lineales en una distribución de probabilidad que enfatiza a la clase ganadora. Para aplicar **backpropagation** en las capas convolucionales, el principal desafío es que los pesos son compartidos espacialmente; esto se resuelve acumulando todas las variaciones locales del gradiente a lo largo de la imagen antes de actualizar cada peso del kernel. Matemáticamente, este proceso se puede simplificar representando la convolución como una multiplicación por una **matriz esparsa $C$** (donde los pesos del kernel se alinean vectorialmente frente a la entrada aplanada), lo que reduce la operación a una capa lineal clásica donde la regla de la cadena se aplica de forma trivial.

>[!INFO] Eficiencia de las Convolutional Neural Networks (CNN)
>Su éxito radica en que el uso de conexiones esparsas reduce drásticamente el costo computacional. Además, la compartición de pesos actúa como un regularizador implícito que exige más a los parámetros, mientras que su propiedad de **equivarianza a la traslación** y su capacidad para construir **jerarquías espaciales** permiten extraer características robustas de las imágenes sin importar su escala o posición.

La **Inteligencia Artificial Explicable (xAI)** es un campo que busca comprender cómo los algoritmos de aprendizaje automático toman sus decisiones, una necesidad crítica en aplicaciones de alto impacto social y ético que también abre paso a una IA Responsable. Se fundamenta en dos principios clave:
- **Legibilidad**: capacidad de mostrar qué características influyeron en la decisión.
- **Explicabilidad**: capacidad de detallar la cadena lógica del razonamiento.

---
## Unidad 11 - Transformers

Los **transformers** son redes neuronales utilizadas para transformar una secuencia en otra basada en un mecanismo de atención. Tienen una arquitectura general determinada por:
- **Encoder**: Recibe la información de la cadena de entrada. Tiene dos componentes, el primero corresponde a una capa que implementa el **Mecanismo de Atención (Self-Attention)**, que relacionará los lexemas de la entrada entre sí. La segunda capa es un MLP. La salida pasa al encoder subsiguiente del stack.
- **Decoder**: La salida final del último encoder es la entrada a cada uno de los decoders, y reciben una entrada adicional que viene de la salida hasta el momento para el primer decoder, y de la salida del decoder anterior para todos los otros. El decoder tiene una capa de Self-Attention, luego una capa de encoder-decoder-attention (que toma la salida de la capa anterior versus las entradas recibidas del encoder) y finalmente un MLP. La salida final del último decoder genera la salida actual, en este caso el token actual de traducción.
```tikz
\definecolor{azul}{HTML}{2D71A6}
\definecolor{naranja}{HTML}{CE8038}
\definecolor{verde}{HTML}{327D4C}
\definecolor{violeta}{HTML}{9780C8}
\definecolor{rosa}{HTML}{C4769B}
\definecolor{gris}{HTML}{767A83}
\begin{document}
\begin{tikzpicture}[
  >=stealth,
  caja/.style={draw=#1, semithick, fill=#1, fill opacity=0.25, text opacity=1, rounded corners=2pt, align=center, font=\small},
  flecha/.style={->, gris, semithick}
]
% Transformer
\draw[gris, semithick, rounded corners=8pt] (0,0) rectangle (12.4,5);
\node[above right, font=\small] at (0.1,5) {Transformer};
% Encoder
\draw[verde, semithick, fill=verde, fill opacity=0.15, rounded corners=8pt] (0.5,0.35) rectangle (5.5,3.5);
\fill[white, rounded corners=2pt] (0.5,4.15) rectangle (5.5,4.75);
\node[caja=verde, minimum width=5cm, minimum height=0.6cm, inner sep=2pt] (en) at (3,4.45) {Encoder $n$};
\node at (3,3.88) {$\vdots$};
% Decoder
\draw[naranja, semithick, fill=naranja, fill opacity=0.15, rounded corners=8pt] (6.9,0.35) rectangle (11.9,3.5);
\fill[white, rounded corners=2pt] (6.9,4.15) rectangle (11.9,4.75);
\node[caja=naranja, minimum width=5cm, minimum height=0.6cm, inner sep=2pt] (dn) at (9.4,4.45) {Decoder $n$};
\node at (9.4,3.88) {$\vdots$};
\fill[white, rounded corners=2pt] (0.8,0.7) rectangle (5.2,1.6);
\node[caja=rosa, minimum width=4.4cm, minimum height=0.9cm, inner sep=2pt] (e1) at (3,1.15) {Self-Attention Layer};
\fill[white, rounded corners=2pt] (0.8,2.2) rectangle (5.2,3.1);
\node[caja=violeta, minimum width=4.4cm, minimum height=0.9cm, inner sep=2pt] (e2) at (3,2.65) {Feed-Forward Neural Network};
\draw[flecha] (e1) -- (e2);
\fill[white, rounded corners=2pt] (7.2,0.57) rectangle (11.6,1.23);
\node[caja=rosa, minimum width=4.4cm, minimum height=0.65cm, inner sep=2pt] (d1) at (9.4,0.9) {Self-Attention Layer};
\fill[white, rounded corners=2pt] (7.2,1.6) rectangle (11.6,2.25);
\node[caja=azul, minimum width=4.4cm, minimum height=0.65cm, inner sep=2pt] (d2) at (9.4,1.93) {Encoder-Decoder Attention};
\fill[white, rounded corners=2pt] (7.2,2.63) rectangle (11.6,3.29);
\node[caja=violeta, minimum width=4.4cm, minimum height=0.65cm, inner sep=2pt] (d3) at (9.4,2.96) {Feed-Forward Neural Network};
\draw[flecha] (d1) -- (d2);
\draw[flecha] (d2) -- (d3);
% Entrada y salida
\fill[white, rounded corners=2pt] (0.85,-1.45) rectangle (5.15,-0.75);
\node[caja=verde, minimum width=4.3cm, minimum height=0.7cm, inner sep=2pt] (i) at (3,-1.1) {Soy un estudiante};
\draw[flecha] (i) -- (e1);
\node[left, font=\small] at (0.7,-1.1) {Input};
\fill[white, rounded corners=2pt] (7.25,5.75) rectangle (11.55,6.45);
\node[caja=verde, minimum width=4.3cm, minimum height=0.7cm, inner sep=2pt] (o) at (9.4,6.1) {I am a student};
\draw[flecha] (dn) -- (o);
\node[right, font=\small] at (11.7,6.1) {Output};
\draw[flecha] (en) -- (dn);
\draw[flecha] (en.east) -- (d2.west);
\end{tikzpicture}
\end{document}
```

Los **embeddings** son los diferentes esquemas de codificación de los lexemas. Las palabras (o tokens) se transforman en números en base a un diccionario global de codificación. Luego, cada token es representado en un vector numérico de dimensión fija, capturando relaciones semánticas y sintácticas en función de su contexto en el lenguaje. Se requiere además que la codificación tenga en cuenta la ubicación del token en la secuencia.
```tikz
\definecolor{verde}{HTML}{327D4C}
\definecolor{gris}{HTML}{767A83}
\begin{document}
\begin{tikzpicture}[
  >=stealth,
  caja/.style={draw=#1, semithick, fill=#1, fill opacity=0.25, text opacity=1, rounded corners=2pt, align=center, font=\small},
  celda/.style={draw, fill=#1, fill opacity=0.35, text opacity=1, inner sep=0pt, font=\small},
  flecha/.style={->, gris, semithick}
]
\node[caja=verde, minimum width=5cm, minimum height=0.9cm] (i) at (0,0) {Soy un estudiante};
\node[caja=verde, minimum width=1.5cm, minimum height=0.9cm] at (-1.75,-2) {Soy};
\node[caja=verde, minimum width=1.5cm, minimum height=0.9cm] at (0,-2) {un};
\node[caja=verde, minimum width=2cm, minimum height=0.9cm] at (2,-2) {estudiante};
\draw[flecha] (0,-0.5) -- node[right, black, font=\small] {Tokenization} (0,-1.5);
\draw[flecha] (0,-2.5) -- node[right, black, font=\small] {Embedding} (0,-3.5);
\node[celda=verde, minimum width=0.42cm, minimum height=0.5cm] at (-3.03,-3.9) {};
\node[celda=verde, minimum width=0.42cm, minimum height=0.5cm] at (-2.61,-3.9) {};
\node[celda=verde, minimum width=0.42cm, minimum height=0.5cm] at (-2.19,-3.9) {};
\node[celda=verde, minimum width=0.42cm, minimum height=0.5cm] at (-1.77,-3.9) {};
\node[below, font=\small] at (-2.4,-4.2) {$x_0$};
\node[celda=verde, minimum width=0.42cm, minimum height=0.5cm] at (-0.63,-3.9) {};
\node[celda=verde, minimum width=0.42cm, minimum height=0.5cm] at (-0.21,-3.9) {};
\node[celda=verde, minimum width=0.42cm, minimum height=0.5cm] at (0.21,-3.9) {};
\node[celda=verde, minimum width=0.42cm, minimum height=0.5cm] at (0.63,-3.9) {};
\node[below, font=\small] at (0,-4.2) {$x_1$};
\node[celda=verde, minimum width=0.42cm, minimum height=0.5cm] at (1.77,-3.9) {};
\node[celda=verde, minimum width=0.42cm, minimum height=0.5cm] at (2.19,-3.9) {};
\node[celda=verde, minimum width=0.42cm, minimum height=0.5cm] at (2.61,-3.9) {};
\node[celda=verde, minimum width=0.42cm, minimum height=0.5cm] at (3.03,-3.9) {};
\node[below, font=\small] at (2.4,-4.2) {$x_2$};
\node[left, font=\small] at (-2.7,0) {Input};
\end{tikzpicture}
\end{document}
```

El **Mecanismo de Atención** es una capa interna que poseen todos los encoders y decoders, cuya función es tener en cuenta otras palabras de la secuencia mientras se está analizando una en particular y permite relacionar los lexemas del lenguaje entre sí. Por ejemplo, de la secuencia "Yo soy un estudiante", la palabra "estudiante" está referenciando el pronombre "Yo". Por eso los pesos de atención deberían ser más fuertes entre estas dos palabras.
$$\text{Attention}(Q, K, V) = \text{SoftMax}\left(\frac{QK^T}{\sqrt{d_k}}\right) V$$
- $Q$ (Queries/Consultas): Representa la palabra o token que se está analizando actualmente y que busca información en el resto de la secuencia.
- $K$ (Keys/Claves): Representa las etiquetas o perfiles de todos los tokens de la secuencia con los cuales se va a comparar la consulta ($Q$).
- $V$ (Values/Valores): Contiene la información real de los tokens, la cual se pondera y extrae una vez que se determina la relevancia de cada uno.
- **$d_k$**: Es la dimensión de los vectores de las claves ($K$), utilizada en el denominador como un factor de escala ($\sqrt{d_k}$) para evitar que el producto punto crezca demasiado y sature la función SoftMax.

El mecanismo de **Multi-Headed Attention** permite al encoder enfocarse en distintas posiciones de la secuencia de manera simultánea, logrando así capturar múltiples tipos de relaciones semánticas y sintácticas al mismo tiempo.

>[!TIP] Positional Encoding
>El mecanismo de atención procesa todos los tokens en paralelo, lo que significa que la red no tiene noción del orden ni de la posición de las palabras en la secuencia. Una posible solución es agregar información a cada palabra sobre su posición en la oración. A esta información se la llama **Positional Encoding**, lo que es un conjunto de $p_i$ valores que se le suma a cada embedding.

Luego de pasar por los encoders y decoders, se deben traducir los números generados a palabras, por lo que se agregan dos nuevas capas:
- **Capa Linear**: red neuronal fully-connected que proyecta el output del último decoder en un vector más grande llamado logits, que otorga un puntaje para cada token.
- **Capa Softmax**: indica cuál token es el más probable que sea el siguiente.

---
## Unidad 12 - Redes Generativas Adversarias

Las **Generative Adversarial Networks (GAN)** son modelos diseñados para generar nuevas muestras de datos (como imágenes) a partir de una distribución conocida, aprendiendo de forma no supervisada la estructura probabilística de un conjunto de datos real. Su arquitectura se basa en un juego entre dos redes que compiten entre sí:
- **Generador ($G$)**: transforma ruido de un espacio latente en muestras artificiales.
- **Discriminador ($D$)**: actúa como un clasificador supervisado intentando distinguir si una muestra es real o creada por el generador.

Este conflicto se formaliza matemáticamente como un **juego MinMax** basado en la función de costo de entropía cruzada binaria (Binary Cross Entropy):
$$\min_{G} \max_{D} V(D, G) = \mathbb{E}_{x \sim P_{\text{data}}}[\log(D(x))] + \mathbb{E}_{z \sim P_z}[\log(1 - D(G(z)))]$$
- **$\max_{D}$**: El discriminador busca maximizar esta función para clasificar correctamente las muestras reales como $1$ ($D(x) \to 1$) y las falsas como $0$ ($D(G(z)) \to 0$, lo que hace que $\log(1 - D(G(z))) \to 0$).
- **$\min_{G}$**: El generador busca minimizarla para engañar al discriminador, intentando que este clasifique sus muestras falsas como reales ($D(G(z)) \to 1$, lo que empuja el término $\log(1 - D(G(z)))$ hacia $-\infty$).
- **$x \sim P_{\text{data}}$**: Representa las muestras extraídas de la distribución de datos reales.
- **$z \sim P_z$**: Representa los vectores de ruido aleatorio que alimentan al generador.

Durante el entrenamiento alternado, ambas redes se ajustan hasta alcanzar un **Equilibrio de Nash**. En este punto óptimo, el generador logra replicar con exactitud la distribución de los datos reales ($P_g = P_{\text{data}}$) y el discriminador ya no puede diferenciarlos, quedando limitado a adivinar con una probabilidad de $0{,}5$ (equivalente a lanzar una moneda). Sin embargo, el entrenamiento de las GAN es altamente inestable y propenso al colapso modal (mode collapse). Este fallo ocurre cuando el generador descubre un tipo de muestra específico que engaña fácilmente al discriminador y se especializa únicamente en producir variaciones de ese único resultado. Al hacerlo, la red pierde la capacidad de generar diversidad y "colapsa" ignorando toda la variedad del conjunto de datos original.