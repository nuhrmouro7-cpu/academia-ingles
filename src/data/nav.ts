export interface NavItem { path: string; label: string; icon: string; desc: string }
export const NAV: { label: string; items: NavItem[] }[] = [
  { label: 'Aprender', items: [
    { path: '/', label: 'Inicio', icon: 'grid', desc: 'Tu resumen y la próxima lección' },
    { path: '/mi-programa', label: 'Mi programa', icon: 'calendar', desc: 'Tus metas, tus días y tu ritmo' },
    { path: '/academia', label: 'Academia', icon: 'cap', desc: 'El curso completo, de A2 a B2' },
    { path: '/confianza', label: 'Confianza', icon: 'heart', desc: 'Charla diaria y perder la vergüenza' },
    { path: '/examenes', label: 'Exámenes y repaso', icon: 'check', desc: 'Prueba de nivel, exámenes y tarjetas' },
    { path: '/vocabulario', label: 'Vocabulario', icon: 'list', desc: 'Todas las palabras del curso con audio' },
  ] },
  { label: 'Practicar', items: [
    { path: '/ingles-de-hoy', label: 'Inglés de hoy', icon: 'sun', desc: 'Una frase y un falso amigo cada día' },
    { path: '/conversaciones', label: 'Conversaciones', icon: 'chat', desc: 'Situaciones reales en las que tú respondes' },
    { path: '/pronunciacion', label: 'Pronunciación', icon: 'sound', desc: 'Sonidos que confundimos en español' },
    { path: '/verbos', label: 'Verbos', icon: 'replay', desc: 'Irregulares: lista y entrenador' },
    { path: '/diario', label: 'Diario', icon: 'journal', desc: 'Escribe unas líneas en inglés' },
    { path: '/cuaderno', label: 'Cuaderno', icon: 'notebook', desc: 'Tus apuntes' },
  ] },
  { label: 'Tú', items: [
    { path: '/progreso', label: 'Mi progreso', icon: 'target', desc: 'Notas, racha y favoritos' },
    { path: '/ia', label: 'Preguntar a la IA', icon: 'ai', desc: 'Dudas y correcciones con Claude' },
    { path: '/secciones', label: 'Todas las secciones', icon: 'layers', desc: 'El mapa de la web' },
    { path: '/ajustes', label: 'Ajustes', icon: 'gear', desc: 'Voz, colores y copia de seguridad' },
  ] },
]
export const ITEMS = NAV.flatMap(g => g.items)
