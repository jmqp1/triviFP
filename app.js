const ALL_CATEGORIES = [{"id": "so", "name": "Sistemas operativos", "icon": "💻", "color": "#2563eb", "desc": "Instalación, arranque, interfaz y configuración básica."}, {"id": "archivos", "name": "Archivos y permisos", "icon": "📁", "color": "#f59e0b", "desc": "Carpetas, rutas, copias, atributos y permisos."}, {"id": "perifericos", "name": "Periféricos y soportes", "icon": "🖨️", "color": "#16a34a", "desc": "Impresoras, escáneres, USB y dispositivos externos."}, {"id": "seguridad", "name": "Seguridad básica", "icon": "🛡️", "color": "#dc2626", "desc": "Antivirus, contraseñas, copias y buenas prácticas."}, {"id": "usuarios", "name": "Usuarios y recursos", "icon": "👥", "color": "#ea580c", "desc": "Cuentas, sesiones, roles y permisos."}, {"id": "mantenimiento", "name": "Diagnóstico y mantenimiento", "icon": "🔧", "color": "#7c3aed", "desc": "Comprobaciones, incidencias y verificación."}];
const DEFAULT_QUESTION_BANK = {"so": [{"d": "Básica", "q": "¿Qué función principal tiene un sistema operativo?", "a": ["Gestionar hardware y software", "Limpiar el monitor", "Aumentar Internet", "Sustituir al antivirus"], "c": 0, "e": "El sistema operativo coordina recursos y aplicaciones."}, {"d": "Básica", "q": "¿Qué opción apaga correctamente un equipo?", "a": ["Apagar desde el menú del sistema", "Desenchufar directamente", "Cerrar la pantalla siempre", "Pulsar cualquier tecla"], "c": 0, "e": "Apagar desde el sistema evita pérdida de datos."}, {"d": "Básica", "q": "¿Qué es el escritorio en un sistema gráfico?", "a": ["El área principal de trabajo", "Una pieza de hardware", "Un cable", "Un antivirus"], "c": 0, "e": "El escritorio permite acceder a ventanas e iconos."}, {"d": "Media", "q": "¿Qué revisarías si la pantalla se ve borrosa?", "a": ["Resolución y escala", "Nombre del archivo", "Papelera", "Volumen"], "c": 0, "e": "Resolución y escala afectan a la visualización."}, {"d": "Media", "q": "¿Qué es un controlador o driver?", "a": ["Software para usar un dispositivo", "Una carpeta", "Una contraseña", "Un monitor"], "c": 0, "e": "El controlador comunica sistema y hardware."}, {"d": "Media", "q": "¿Por qué reiniciar tras una actualización?", "a": ["Para aplicar cambios", "Para borrar archivos", "Para cambiar usuario", "Para imprimir"], "c": 0, "e": "Algunos cambios requieren reinicio."}, {"d": "Media", "q": "¿Dónde se configura idioma, fecha y hora?", "a": ["Configuración o panel de control", "Papelera", "Cable HDMI", "Cartucho"], "c": 0, "e": "Son ajustes básicos del sistema."}, {"d": "Reto", "q": "Tras instalar un sistema, ¿qué comprobarías?", "a": ["Arranque, usuario, periféricos y actualizaciones", "Iconos", "Borrar usuario", "Desconectar disco"], "c": 0, "e": "Hay que verificar que el equipo queda operativo."}, {"d": "Reto", "q": "¿Por qué importa la zona horaria?", "a": ["Afecta a fechas y sincronización", "Aumenta RAM", "Elimina virus", "Cambia disco"], "c": 0, "e": "Una hora incorrecta causa errores de servicios y archivos."}, {"d": "Reto", "q": "El equipo arranca pero no entra al escritorio. ¿Qué revisarías?", "a": ["Usuario, contraseña y mensajes de error", "Color de caja", "Marca del ratón", "Altura de mesa"], "c": 0, "e": "El acceso depende de credenciales y perfil."}], "archivos": [{"d": "Básica", "q": "¿Qué diferencia hay entre copiar y mover?", "a": ["Copiar duplica; mover cambia ubicación", "Copiar borra", "Son lo mismo", "Mover crea antivirus"], "c": 0, "e": "Copiar mantiene original; mover traslada."}, {"d": "Básica", "q": "¿Para qué sirve una carpeta?", "a": ["Para organizar archivos", "Para batería", "Para teclado", "Para Internet"], "c": 0, "e": "Las carpetas clasifican información."}, {"d": "Básica", "q": "¿Qué indica la extensión .pdf?", "a": ["Documento PDF", "Audio siempre", "Virus seguro", "Cable"], "c": 0, "e": "La extensión orienta sobre el tipo de archivo."}, {"d": "Media", "q": "Si borras un archivo por error, ¿dónde buscar primero?", "a": ["Papelera de reciclaje", "BIOS", "Cable VGA", "Router"], "c": 0, "e": "La papelera puede conservar archivos borrados."}, {"d": "Media", "q": "Un usuario no puede modificar una carpeta. ¿Causa probable?", "a": ["No tiene permisos de escritura", "Pantalla apagada", "Ratón sucio", "Mayúsculas"], "c": 0, "e": "Los permisos controlan lectura y escritura."}, {"d": "Media", "q": "¿Qué es una ruta de archivo?", "a": ["Ubicación completa del archivo", "Velocidad CPU", "Tamaño monitor", "Antivirus"], "c": 0, "e": "La ruta indica carpeta y unidad."}, {"d": "Media", "q": "¿Qué significa solo lectura?", "a": ["Se consulta pero no se modifica fácilmente", "Se borra al abrir", "No ocupa espacio", "Es una foto"], "c": 0, "e": "Solo lectura evita modificaciones accidentales."}, {"d": "Reto", "q": "¿Qué práctica facilita encontrar documentos?", "a": ["Carpetas con nombres claros", "Todo en escritorio", "Archivo1 archivo2", "Quitar extensiones"], "c": 0, "e": "La organización facilita localizar información."}, {"d": "Reto", "q": "¿Qué pasa si cambias manualmente una extensión?", "a": ["El programa puede no reconocerlo", "Aumenta RAM", "Duplica pantalla", "Rompe ratón"], "c": 0, "e": "Cambiar extensión no convierte el contenido."}, {"d": "Reto", "q": "Antes de borrar una carpeta importante, ¿qué comprobar?", "a": ["Contenido y copia de seguridad", "Color escritorio", "Marca monitor", "Volumen"], "c": 0, "e": "Evita pérdidas de información."}], "perifericos": [{"d": "Básica", "q": "¿Cuál es periférico de entrada?", "a": ["Teclado", "Monitor", "Altavoces", "Impresora"], "c": 0, "e": "El teclado introduce datos."}, {"d": "Básica", "q": "¿Cuál es periférico de salida?", "a": ["Monitor", "Ratón", "Escáner", "Micrófono"], "c": 0, "e": "El monitor muestra información."}, {"d": "Básica", "q": "¿Para qué sirve un escáner?", "a": ["Digitalizar documentos", "Aumentar RAM", "Apagar equipo", "Borrar archivos"], "c": 0, "e": "Convierte documentos físicos en archivos."}, {"d": "Media", "q": "¿Por qué expulsar un USB antes de retirarlo?", "a": ["Evitar pérdida de datos", "Cargar batería", "Aumentar capacidad", "Formatear"], "c": 0, "e": "Puede haber escrituras pendientes."}, {"d": "Media", "q": "Una impresora no imprime. ¿Qué revisar primero?", "a": ["Conexión, encendido, cola y papel", "Desinstalar SO", "Cambiar contraseña", "Eliminar documentos"], "c": 0, "e": "Primero se revisan causas simples."}, {"d": "Media", "q": "¿Qué es un puerto USB?", "a": ["Conector para periféricos", "Programa dibujo", "Contraseña", "Carpeta oculta"], "c": 0, "e": "Permite conectar dispositivos."}, {"d": "Media", "q": "El teclado escribe símbolos incorrectos. ¿Qué revisar?", "a": ["Idioma o distribución", "Color ratón", "Fondo", "Papelera"], "c": 0, "e": "La distribución afecta a símbolos."}, {"d": "Reto", "q": "Un dispositivo no aparece al conectarlo. ¿Causa probable?", "a": ["Driver, puerto o cable", "Muchos iconos", "Hora correcta", "Pocas carpetas"], "c": 0, "e": "La detección depende de conexión y controlador."}, {"d": "Reto", "q": "¿Qué es impresora predeterminada?", "a": ["La usada por defecto", "La más cara", "La sin papel", "La inalámbrica"], "c": 0, "e": "Se selecciona automáticamente al imprimir."}, {"d": "Reto", "q": "¿Para qué sirve una página de prueba?", "a": ["Comprobar conexión, driver y calidad", "Gastar tóner", "Cambiar usuario", "Crear carpetas"], "c": 0, "e": "Confirma que la impresora funciona."}], "seguridad": [{"d": "Básica", "q": "¿Para qué sirve un antivirus?", "a": ["Detectar y bloquear malware", "Aumentar pantalla", "Crear carpetas", "Imprimir rápido"], "c": 0, "e": "Protege frente a software malicioso."}, {"d": "Básica", "q": "¿Para qué sirve una copia de seguridad?", "a": ["Recuperar datos", "Cambiar color", "Borrar virus siempre", "Apagar rápido"], "c": 0, "e": "Permite restaurar información."}, {"d": "Básica", "q": "¿Cuál es contraseña más segura?", "a": ["Frase larga con letras, números y símbolos", "123456", "Nombre", "Fecha nacimiento"], "c": 0, "e": "Las contraseñas largas son más resistentes."}, {"d": "Media", "q": "¿Por qué son importantes las actualizaciones?", "a": ["Corrigen fallos y vulnerabilidades", "Duplican RAM", "Evitan contraseñas", "Eliminan copias"], "c": 0, "e": "Mejoran seguridad y estabilidad."}, {"d": "Media", "q": "¿Qué es malware?", "a": ["Software malicioso", "Monitor grande", "Archivo texto", "Carpeta"], "c": 0, "e": "Puede dañar o robar información."}, {"d": "Media", "q": "¿Qué hacer con un archivo sospechoso?", "a": ["No abrirlo y verificar", "Abrirlo rápido", "Renombrar y ejecutar", "Compartirlo"], "c": 0, "e": "La prudencia evita infecciones."}, {"d": "Media", "q": "¿Qué significa bloquear sesión?", "a": ["Impedir acceso al ausentarse", "Apagar monitor", "Cerrar Internet", "Cambiar fondo"], "c": 0, "e": "Protege el trabajo abierto."}, {"d": "Reto", "q": "¿Qué ayuda ante averías?", "a": ["Copias en ubicaciones distintas", "Todo en escritorio", "No usar contraseña", "Nunca actualizar"], "c": 0, "e": "Reduce riesgo de pérdida total."}, {"d": "Reto", "q": "¿Cómo reducir riesgos al instalar software?", "a": ["Fuentes oficiales y revisar permisos", "Cualquier anuncio", "Desactivar antivirus", "No leer mensajes"], "c": 0, "e": "Las fuentes confiables reducen malware."}, {"d": "Reto", "q": "Antes de formatear, ¿qué hacer?", "a": ["Copia de seguridad", "Cambiar fondo", "Abrir música", "Limpiar pantalla"], "c": 0, "e": "Formatear puede borrar datos."}], "usuarios": [{"d": "Básica", "q": "¿Qué significa iniciar sesión?", "a": ["Acceder con cuenta de usuario", "Encender monitor", "Abrir web", "Imprimir"], "c": 0, "e": "Identifica al usuario."}, {"d": "Básica", "q": "¿Qué es una cuenta de usuario?", "a": ["Identidad con permisos", "Cable red", "Monitor", "Carpeta papel"], "c": 0, "e": "Permite configurar y proteger acceso."}, {"d": "Básica", "q": "¿Qué es cerrar sesión?", "a": ["Salir de la cuenta actual", "Romper monitor", "Borrar disco", "Cerrar puerta"], "c": 0, "e": "Protege el entorno del usuario."}, {"d": "Media", "q": "Administrador vs usuario estándar:", "a": ["Administrador cambia configuraciones críticas", "Estándar tiene más permisos", "No hay diferencias", "Admin no instala"], "c": 0, "e": "Administrador tiene permisos más amplios."}, {"d": "Media", "q": "¿Por qué no usar siempre administrador?", "a": ["Aumenta impacto de errores o malware", "No permite teclado", "Impide guardar", "Desactiva Internet"], "c": 0, "e": "Permisos limitados reducen riesgos."}, {"d": "Media", "q": "¿Qué permiso permite modificar archivos?", "a": ["Escritura o modificación", "Solo lectura", "Sin acceso", "Vista previa"], "c": 0, "e": "Modificar requiere escritura."}, {"d": "Media", "q": "¿Qué es un recurso compartido?", "a": ["Carpeta o impresora accesible", "Archivo borrado", "Tecla", "Contraseña papel"], "c": 0, "e": "Permite acceso controlado."}, {"d": "Reto", "q": "En monousuario, ¿por qué configurar bien la cuenta?", "a": ["Define entorno, permisos y seguridad", "Elimina SO", "Cambia pantalla física", "Instala tinta"], "c": 0, "e": "Incluso un usuario necesita configuración segura."}, {"d": "Reto", "q": "Permisos excesivos al compartir carpeta pueden causar:", "a": ["Borrado o modificación no autorizada", "Más seguridad", "Más disco", "Apagar impresora"], "c": 0, "e": "Se deben aplicar permisos mínimos."}, {"d": "Reto", "q": "Si un recurso compartido no abre, ¿qué revisar?", "a": ["Conectividad, ruta, permisos y credenciales", "Color icono", "Volumen", "Papelera"], "c": 0, "e": "Depende de red y autenticación."}], "mantenimiento": [{"d": "Básica", "q": "Si no hay sonido, ¿qué revisar primero?", "a": ["Volumen, salida y altavoces", "Extensión archivo", "Fondo", "Papelera"], "c": 0, "e": "Se empieza por comprobaciones simples."}, {"d": "Básica", "q": "¿Qué es mantenimiento preventivo?", "a": ["Acciones para evitar fallos", "Reparar solo roto", "Borrar todo", "Nunca actualizar"], "c": 0, "e": "Reduce incidencias."}, {"d": "Básica", "q": "¿Qué significa verificar instalación?", "a": ["Comprobar que funciona", "Elegir fondo", "Pesar ordenador", "Cerrar ventanas"], "c": 0, "e": "Confirma funcionalidad."}, {"d": "Media", "q": "Icono de advertencia en dispositivo indica:", "a": ["Posible problema de driver o funcionamiento", "Dispositivo nuevo", "No necesita energía", "Está protegido"], "c": 0, "e": "Suele señalar error de controlador."}, {"d": "Media", "q": "Equipo lento al iniciar. ¿Qué revisar?", "a": ["Programas de inicio, espacio y actualizaciones", "Color ratón", "Altura mesa", "Carpetas vacías"], "c": 0, "e": "El rendimiento depende de recursos."}, {"d": "Media", "q": "¿Para qué reiniciar tras instalación?", "a": ["Aplicar cambios", "Borrar documentos", "Cambiar claves", "Limpiar teclado"], "c": 0, "e": "Algunos cambios necesitan reinicio."}, {"d": "Media", "q": "Falta de espacio en disco puede provocar:", "a": ["Errores al guardar o actualizar", "Más velocidad", "Mejor imagen", "Más USB"], "c": 0, "e": "El sistema necesita espacio libre."}, {"d": "Reto", "q": "Pasos ante incidencia sencilla:", "a": ["Observar, comprobar, probar y registrar", "Cambiar piezas al azar", "Culpar sin revisar", "Formatear siempre"], "c": 0, "e": "Un método ordenado evita errores."}, {"d": "Reto", "q": "¿Qué documento registra incidencias?", "a": ["Ficha o parte de mantenimiento", "Fondo", "Historial navegador", "Favoritos"], "c": 0, "e": "Permite seguimiento de soluciones."}, {"d": "Reto", "q": "Al finalizar mantenimiento de aula, comprobar:", "a": ["Arranque, sesión, periféricos, actualizaciones y registro", "Solo apagado", "Pegatina", "Teclado recto"], "c": 0, "e": "Se termina verificando y registrando."}]};
const STORAGE_KEY = "trivifp_question_bank_v1";
let QUESTION_BANK = loadQuestionBank();

const state = { teams: [], currentTeamIndex: 0, categories: [], targetWedges: 4, timeLimit: 45, timerId: null, remaining: 0, currentQuestion: null, currentCategory: null, answered: false, history: [] };
let editingQuestion = null;

const $ = (selector) => document.querySelector(selector);
const setupScreen = $("#setup-screen"), gameScreen = $("#game-screen"), teamCountInput = $("#team-count"), teamNameFields = $("#team-name-fields"), categoryMode = $("#category-mode"), targetWedgesInput = $("#target-wedges"), timeLimitSelect = $("#time-limit"), scoreboard = $("#scoreboard"), categoryBoard = $("#category-board"), questionCard = $("#question-card"), answersEl = $("#answers"), feedbackEl = $("#feedback"), currentTeamName = $("#current-team-name"), turnStatus = $("#turn-status"), timerEl = $("#timer");

function deepCopy(value) { return JSON.parse(JSON.stringify(value)); }
function loadQuestionBank() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : deepCopy(DEFAULT_QUESTION_BANK);
  } catch (error) {
    return deepCopy(DEFAULT_QUESTION_BANK);
  }
}
function saveQuestionBank() { localStorage.setItem(STORAGE_KEY, JSON.stringify(QUESTION_BANK)); }

function buildTeamInputs(){
  const count=Math.max(2,Math.min(8,Number(teamCountInput.value)||2));
  teamCountInput.value=count;
  teamNameFields.innerHTML="";
  for(let i=1;i<=count;i++){
    const label=document.createElement("label");
    label.innerHTML=`Nombre del equipo ${i}<input class="team-name" value="Equipo ${i}" />`;
    teamNameFields.appendChild(label);
  }
}
function getActiveCategories(){return Number(categoryMode.value)===6?ALL_CATEGORIES:[ALL_CATEGORIES[0],ALL_CATEGORIES[1],ALL_CATEGORIES[2],ALL_CATEGORIES[3]];}
function startGame(){
  const names=Array.from(document.querySelectorAll(".team-name")).map((input,i)=>input.value.trim()||`Equipo ${i+1}`);
  state.categories=getActiveCategories();
  state.targetWedges=Math.min(Number(targetWedgesInput.value)||4,state.categories.length);
  state.timeLimit=Number(timeLimitSelect.value)||0;
  state.currentTeamIndex=0;
  state.history=[];
  state.teams=names.map(name=>({name,score:0,wedges:new Set()}));
  setupScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  questionCard.classList.add("hidden");
  renderAll();
}
function renderAll(){renderScoreboard();renderBoard();updateTurnPanel();updateTimerDisplay();}
function renderScoreboard(){
  scoreboard.innerHTML="";
  state.teams.forEach((team,index)=>{
    const div=document.createElement("div");
    div.className=`team-score ${index===state.currentTeamIndex?"active":""}`;
    const wedgesHtml=state.categories.map(cat=>`<span class="wedge ${team.wedges.has(cat.id)?"earned":""}" style="${team.wedges.has(cat.id)?`background:${cat.color}`:""}"></span>`).join("");
    div.innerHTML=`<div class="team-score-header"><span>${team.name}</span><span>${team.score} pts</span></div><div class="wedges">${wedgesHtml}</div>`;
    scoreboard.appendChild(div);
  });
}
function renderBoard(){
  categoryBoard.innerHTML="";
  state.categories.forEach(category=>{
    const button=document.createElement("button");
    button.className="category-tile";
    button.style.background=category.color;
    button.innerHTML=`<span>${category.icon}</span><strong>${category.name}</strong><small>${category.desc}</small>`;
    button.addEventListener("click",()=>askQuestion(category));
    categoryBoard.appendChild(button);
  });
}
function updateTurnPanel(){
  const team=state.teams[state.currentTeamIndex];
  currentTeamName.textContent=team.name;
  turnStatus.textContent="Elige una categoría para responder.";
  renderScoreboard();
}
function askQuestion(category){
  clearTimer();
  state.currentCategory=category;
  state.answered=false;
  const pool=QUESTION_BANK[category.id]||[];
  if(pool.length===0){alert("No hay preguntas en esta categoría. Añade alguna desde el modo docente.");return;}
  state.currentQuestion=pool[Math.floor(Math.random()*pool.length)];
  $("#question-category").textContent=category.name;
  $("#question-category").style.background=category.color;
  $("#question-category").style.color="#fff";
  $("#question-difficulty").textContent=state.currentQuestion.d;
  $("#question-text").textContent=state.currentQuestion.q;
  answersEl.innerHTML="";
  feedbackEl.className="feedback hidden";
  feedbackEl.innerHTML="";
  $("#btn-next-turn").classList.add("hidden");
  questionCard.classList.remove("hidden");
  state.currentQuestion.a.forEach((answer,index)=>{
    const button=document.createElement("button");
    button.className="answer-btn";
    button.textContent=answer;
    button.addEventListener("click",()=>answerQuestion(index));
    answersEl.appendChild(button);
  });
  turnStatus.textContent=`Respondiendo: ${category.name}`;
  startTimer();
}
function answerQuestion(index,timedOut=false){
  if(state.answered)return;
  state.answered=true;
  clearTimer();
  const q=state.currentQuestion,category=state.currentCategory,team=state.teams[state.currentTeamIndex];
  const isCorrect=!timedOut&&index===q.c;
  const selectedAnswer=index>=0&&q.a[index]?q.a[index]:"";
  const resultLabel=isCorrect?"Correcta":(timedOut?"Tiempo agotado":"Incorrecta");
  const buttons=Array.from(answersEl.querySelectorAll("button"));
  buttons.forEach((button,i)=>{button.disabled=true;if(i===q.c)button.classList.add("correct");if(i===index&&!isCorrect)button.classList.add("incorrect");});
  let pointsEarned=0;
  if(isCorrect){
    const bonus=state.remaining>0&&state.timeLimit>0?5:0;
    pointsEarned=10+bonus;
    team.score+=pointsEarned;
    team.wedges.add(category.id);
    feedbackEl.className="feedback success";
    feedbackEl.innerHTML=`<strong>¡Correcto!</strong> +${pointsEarned} puntos. ${q.e}`;
  }else{
    feedbackEl.className="feedback error";
    feedbackEl.innerHTML=`<strong>${timedOut?"Tiempo agotado.":"No es correcto."}</strong> ${q.e}`;
  }
  state.history.push({fecha:new Date().toLocaleString(),equipo:team.name,categoria:category.name,dificultad:q.d,pregunta:q.q,respuesta:selectedAnswer,correcta:q.a[q.c],resultado:resultLabel,puntos:pointsEarned});
  feedbackEl.classList.remove("hidden");
  $("#btn-next-turn").classList.remove("hidden");
  renderScoreboard();
  checkWinner();
}
function nextTurn(){questionCard.classList.add("hidden");state.currentTeamIndex=(state.currentTeamIndex+1)%state.teams.length;updateTurnPanel();}
function checkWinner(){
  const winner=state.teams.find(team=>team.wedges.size>=state.targetWedges);
  if(!winner)return;
  clearTimer();
  $("#winner-title").textContent=`¡Gana ${winner.name}!`;
  $("#winner-message").textContent=`Ha conseguido ${winner.wedges.size} quesitos y ${winner.score} puntos.`;
  $("#winner-modal").classList.remove("hidden");
}
function startTimer(){
  state.remaining=state.timeLimit;
  updateTimerDisplay();
  if(!state.timeLimit)return;
  state.timerId=setInterval(()=>{state.remaining-=1;updateTimerDisplay();if(state.remaining<=0)answerQuestion(-1,true);},1000);
}
function clearTimer(){if(state.timerId)clearInterval(state.timerId);state.timerId=null;}
function updateTimerDisplay(){timerEl.textContent=state.timeLimit?`${state.remaining}s`:"--";timerEl.style.background=state.remaining<=10&&state.timeLimit?"#dc2626":"#111827";}
function randomCategory(){const category=state.categories[Math.floor(Math.random()*state.categories.length)];askQuestion(category);}
function resetGame(){clearTimer();state.teams=[];state.currentTeamIndex=0;questionCard.classList.add("hidden");gameScreen.classList.add("hidden");setupScreen.classList.remove("hidden");$("#winner-modal").classList.add("hidden");buildTeamInputs();}

function csvEscape(value){return '"'+String(value??'').replaceAll('"','""')+'"';}
function downloadTextFile(filename,content,mimeType){
  const blob=new Blob([content],{type:mimeType});
  const url=URL.createObjectURL(blob);
  const link=document.createElement("a");
  link.href=url;
  link.download=filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
function exportCSV(){
  const headers=["fecha","equipo","categoria","dificultad","pregunta","respuesta","correcta","resultado","puntos"];
  const rows=state.history.map(item=>headers.map(header=>csvEscape(item[header])).join(";"));
  const summary=state.teams.length?["","Resumen por equipos","equipo;puntos;quesitos",...state.teams.map(team=>`${csvEscape(team.name)};${csvEscape(team.score)};${csvEscape(team.wedges.size)}`)]:[];
  const csv=[headers.join(";"),...rows,...summary].join("\n");
  const date=new Date().toISOString().slice(0,10);
  downloadTextFile(`trivifp_resultados_${date}.csv`,csv,"text/csv;charset=utf-8");
}

function openTeacher(){populateTeacherCategories();clearTeacherForm();renderTeacherList();$("#teacher-panel").classList.remove("hidden");}
function closeTeacher(){$("#teacher-panel").classList.add("hidden");}
function populateTeacherCategories(){
  const select=$("#teacher-category");
  select.innerHTML=ALL_CATEGORIES.map(cat=>`<option value="${cat.id}">${cat.name}</option>`).join("");
}
function clearTeacherForm(){
  editingQuestion=null;
  $("#teacher-form-title").textContent="Nueva pregunta";
  $("#teacher-difficulty").value="Básica";
  $("#teacher-question").value="";
  for(let i=0;i<4;i++) $("#teacher-a"+i).value="";
  $("#teacher-correct").value="0";
  $("#teacher-explanation").value="";
}
function getTeacherFormQuestion(){
  const categoryId=$("#teacher-category").value;
  const data={d:$("#teacher-difficulty").value,q:$("#teacher-question").value.trim(),a:[$("#teacher-a0").value.trim(),$("#teacher-a1").value.trim(),$("#teacher-a2").value.trim(),$("#teacher-a3").value.trim()],c:Number($("#teacher-correct").value),e:$("#teacher-explanation").value.trim()};
  if(!data.q||data.a.some(answer=>!answer)||!data.e){alert("Completa la pregunta, las cuatro respuestas y la explicación.");return null;}
  return {categoryId,data};
}
function saveTeacherQuestion(){
  const form=getTeacherFormQuestion();
  if(!form)return;
  if(!QUESTION_BANK[form.categoryId])QUESTION_BANK[form.categoryId]=[];
  if(editingQuestion){
    QUESTION_BANK[editingQuestion.categoryId].splice(editingQuestion.index,1);
    QUESTION_BANK[form.categoryId].push(form.data);
  }else{
    QUESTION_BANK[form.categoryId].push(form.data);
  }
  saveQuestionBank();
  clearTeacherForm();
  renderTeacherList();
}
function renderTeacherList(){
  const list=$("#teacher-list");
  list.innerHTML="";
  let total=0;
  ALL_CATEGORIES.forEach(cat=>{
    const items=QUESTION_BANK[cat.id]||[];
    total+=items.length;
    items.forEach((item,index)=>{
      const div=document.createElement("div");
      div.className="teacher-item";
      div.innerHTML=`<header><strong>${cat.name} · ${item.d}</strong><small>${index+1}</small></header><p>${item.q}</p><div class="teacher-item-actions"><button class="ghost-btn" data-edit-cat="${cat.id}" data-edit-index="${index}">Editar</button><button class="ghost-btn danger-text" data-del-cat="${cat.id}" data-del-index="${index}">Borrar</button></div>`;
      list.appendChild(div);
    });
  });
  $("#teacher-count").textContent=`${total} preguntas disponibles`;
  list.querySelectorAll("[data-edit-cat]").forEach(btn=>btn.addEventListener("click",()=>editTeacherQuestion(btn.dataset.editCat,Number(btn.dataset.editIndex))));
  list.querySelectorAll("[data-del-cat]").forEach(btn=>btn.addEventListener("click",()=>deleteTeacherQuestion(btn.dataset.delCat,Number(btn.dataset.delIndex))));
}
function editTeacherQuestion(categoryId,index){
  const item=QUESTION_BANK[categoryId][index];
  editingQuestion={categoryId,index};
  $("#teacher-form-title").textContent="Editar pregunta";
  $("#teacher-category").value=categoryId;
  $("#teacher-difficulty").value=item.d;
  $("#teacher-question").value=item.q;
  for(let i=0;i<4;i++) $("#teacher-a"+i).value=item.a[i]||"";
  $("#teacher-correct").value=String(item.c);
  $("#teacher-explanation").value=item.e;
}
function deleteTeacherQuestion(categoryId,index){
  if(!confirm("¿Borrar esta pregunta?"))return;
  QUESTION_BANK[categoryId].splice(index,1);
  saveQuestionBank();
  clearTeacherForm();
  renderTeacherList();
}
function restoreQuestionBank(){
  if(!confirm("¿Restaurar el banco inicial? Se perderán las preguntas añadidas o editadas en este navegador."))return;
  QUESTION_BANK=deepCopy(DEFAULT_QUESTION_BANK);
  saveQuestionBank();
  clearTeacherForm();
  renderTeacherList();
}
function exportQuestionBank(){downloadTextFile("trivifp_banco_preguntas.json",JSON.stringify(QUESTION_BANK,null,2),"application/json;charset=utf-8");}

teamCountInput.addEventListener("change",buildTeamInputs);
categoryMode.addEventListener("change",()=>{targetWedgesInput.max=categoryMode.value;if(Number(targetWedgesInput.value)>Number(categoryMode.value))targetWedgesInput.value=categoryMode.value;});
$("#btn-start").addEventListener("click",startGame);
$("#btn-next-turn").addEventListener("click",nextTurn);
$("#btn-random-category").addEventListener("click",randomCategory);
$("#btn-skip").addEventListener("click",()=>answerQuestion(-1,false));
$("#btn-reset").addEventListener("click",resetGame);
$("#btn-play-again").addEventListener("click",resetGame);
$("#btn-export").addEventListener("click",exportCSV);
$("#btn-export-final").addEventListener("click",exportCSV);
$("#btn-teacher").addEventListener("click",openTeacher);
$("#btn-teacher-top").addEventListener("click",openTeacher);
$("#btn-close-teacher").addEventListener("click",closeTeacher);
$("#btn-save-question").addEventListener("click",saveTeacherQuestion);
$("#btn-clear-question").addEventListener("click",clearTeacherForm);
$("#btn-restore-bank").addEventListener("click",restoreQuestionBank);
$("#btn-export-bank").addEventListener("click",exportQuestionBank);

buildTeamInputs();
