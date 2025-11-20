//1. Control de versiones de código
let version_Actual = 6.0
let nueva_Version = 6.9

if (nueva_Version > version_Actual ){
    console.log("Actualización disponible")
}   else{
    console.log("Versión actualizada")
}
//________________________________________________________
//2. Validación de contraseña segura 
let contraseña = "S4IDVARA"
if (contraseña.length >= 8 && /\d/.test(contraseña)) {
console.log (" La contraseña es aceptable ")
} else{
    console.log("La contraseña NO cumple los requisitos ")
}
//________________________________________________________
//3. Conteo de pruebas aprobadas
let pruebas = ["ok", "fail", "ok", "ok", "fail"]
let aprobadas = 0;

for (let resultado of pruebas) {
  if (resultado === "ok") {
    aprobadas++
  }
}

console.log(`Pruebas aprobadas: ${aprobadas}/${pruebas.length}`)
//_________________________________________________________
//4. Promedio de cobertura de código
let coberturas = [80, 80, 80, 80, 80]
let promedio = coberturas.reduce((a, b) => a + b, 0) / coberturas.length

console.log("Promedio de cobertura:", promedio)
if (promedio >= 80) console.log(" Cumple el mínimo")
else console.log(" No cumple el mínimo")
//__________________________________________________________
//5. Clasificación de complejidad algorítmica
let lineasCodigo = 500

if (lineasCodigo < 100) console.log("Simple")
else if (lineasCodigo <= 500) console.log("Moderado")
else console.log("Complejo")
//_________________________________________________________
//6. Registro diario de commits
let commits = [3, 5, 7, 2, 6, 4, 8]

let suma = 0
for (let i = 0; i < commits.length; i++) {
  suma += commits[i]
}

let promedioCommits = suma / commits.length

let maxCommits = commits[0]
let diaMasActivo = 1

for (let i = 1; i < commits.length; i++) {
  if (commits[i] > maxCommits) {
    maxCommits = commits[i]
    diaMasActivo = i + 1
  }
}

console.log("Promedio de commits:", promedioCommits)
console.log("Día con más actividad: Día", diaMasActivo)
//______________________________________________________
//7. Detección de errores de compilación
let errores = [5, 2, 4, 0, 1]
let i = 0
let intentosConMasDe3 = 0

while (errores[i] !== 0) {
    if (errores[i] > 3) {
        intentosConMasDe3++
    }
    i++
}

console.log("Intentos con más de 3 errores:", intentosConMasDe3)
//_____________________________________________________
//8. Conversión de tiempo de ejecución
function convertir(segundos) {
  let min = Math.floor(segundos / 60)
  let seg = segundos % 60;
  return `${min} min ${seg} seg`
}

console.log("Tiempo de ejecución:", convertir(135))
//_____________________________________________________
//9. Control de recursos del servidor
function verificarRecursos(cpu, ram, disco) {
  if (cpu > 90 || ram > 90 || disco > 90)
    console.log(" Advertencia: sobrecarga detectada")
  else
    console.log(" Recursos estables")
}

verificarRecursos(85, 92, 70)
//____________________________________________________
//10. Cálculo de productividad del equipo
let historias = 40
let horas = 20;
let velocidad = historias / horas
let objetivo = 1.5

console.log("Velocidad:", velocidad)
if (velocidad >= objetivo)
  console.log(" Supera el objetivo")
else
  console.log(" No alcanza el objetivo")
//____________________________________________________
//11. Conteo de bugs críticos
let severidades = [3, 4, 2, 5, 1, 4, 3, 5, 2, 4]
let bugsCriticos = 0

for (let s of severidades) {
  if (s >= 4) bugsCriticos++
}

console.log("Bugs críticos:", bugsCriticos)
//____________________________________________________
//12. Verificación de despliegue exitoso
function verificar_Despliegue(pruebas, errores) {
  if (pruebas >= 95 && errores <= 2)
    console.log(" Puede liberarse a producción")
  else
    console.log(" No cumple condiciones")
}

verificar_Despliegue(97, 1)
//_____________________________________________________
//13. Registro de módulos desarrollados
let modulos = [
  { nombre: "Login", lineas: 120 },
  { nombre: "Dashboard", lineas: 300 },
  { nombre: "API", lineas: 200 },
]

let totalLineas = 0;
for (let m of modulos) totalLineas += m.lineas

console.log("Total de líneas desarrolladas:", totalLineas)
//______________________________________________________
//14. Cálculo del costo de desarrollo
function costoProyecto(horasT, costoPorHora) {
  return horasT * costoPorHora
}

console.log("Costo total del proyecto:", costoProyecto(120, 10))
//______________________________________________________
//15. Control de entregas del sprint
let fecha_Inicio = new Date("2025-11-01")
let duracionDias = 14

let fecha_Entrega = new Date(fecha_Inicio)
fecha_Entrega.setDate(fecha_Inicio.getDate() + duracionDias)

console.log("Fecha estimada de entrega:", fecha_Entrega.toDateString())
//______________________________________________________
//16. Simulación de usuarios activos
let usuarios = 500
let dias = 0

while (usuarios <= 1000) {
  usuarios *= 1.05
  dias++
}

console.log(`Se superaron 1000 usuarios en ${dias} días`)
//______________________________________________________
//17. Cálculo de eficiencia del código
function eficiencia(operaciones, tiempo) {
  return operaciones / tiempo
}

console.log("Eficiencia:", eficiencia(5000, 25))
//______________________________________________________
//18. Promedio de satisfacción del usuario
let calificaciones = [4, 5, 3, 4, 5, 4]
let promedioSatisfaccion = calificaciones.reduce((a, b) => a + b, 0) / calificaciones.length

console.log("Promedio de satisfacción:", promedioSatisfaccion);
if (promedioSatisfaccion >= 4.0)
  console.log(" Supera el estándar")
else
  console.log(" No lo alcanza")
//______________________________________________________
//19. Clasificación de commits por autor
let commitsPorAutor = {
  "Said": 15,
  "Santiago": 22,
  "Juan": 18,
};

let autorMasActivo = Object.keys(commitsPorAutor).reduce((a, b) =>
  commitsPorAutor[a] > commitsPorAutor[b] ? a : b
);

console.log("Autor más activo:", autorMasActivo)
//______________________________________________________
//20. Simulación de peticiones al servidor
let total_Peticiones = 0
let iteraciones = 0

while (total_Peticiones <= 1000) {
  let nuevas = Math.floor(Math.random() * 51) + 50; 
  total_Peticiones += nuevas
  iteraciones++
}

console.log(`Servidor recibió ${total_Peticiones} peticiones en ${iteraciones} rondas`)
