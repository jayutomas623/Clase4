# Clase4

Problema: Generacion de numeros primos

Inicialmente el codigo generaba numeros pares e impares hasta alcanzar el limite deseado. El reto fue generar una serie correlativa de numeros primos hasta el limite establecido osea 
(que si se pone generar 90, se generarian 90 numeros primos).

Solucion:

Empleamos un algoritmo de busqueda que recorra los numeros del 2 en adelante, mediante un ciclo for se va sumando a una varible y esta se divide dentro del mismo para verificar si es un numero primo, en caso
que si se muestra entre la lista de los numeros primos.

Problema: Encontrar la palabra dentro del parrafo

Se trata de permitir ingresar primero un parrafo dentro de un "textarea" y posteriormente permitir ingresar una palabra cualquiera, cuando se de al boton "generar" ejecutara una busqueda binaria para ver si 
en el parrafo ingresado existe esa palabra. En caso de si existir debe mostrar un mensaje que lo confirme, en caso contrario mostrar de la misma forma un mensaje de informacion.

Solucion:

Primero se toma el parrafo ingresado y se divide en palabras, que se ordenaran de forma alfabetica para facilitar la busqueda, luego en la busqueda binaria se busca primeramente por la parte central de la lista.
