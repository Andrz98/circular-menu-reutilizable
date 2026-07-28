# Contextual Circular Menu

Menú contextual radial para React que aparece en la coordenada exacta del clic derecho.

El componente funciona como un overlay independiente: no añade fondos, no altera el
layout de la aplicación y no contiene nombres, colores ni acciones de negocio.

## Características

- Apertura mediante clic derecho.
- Posicionamiento con `clientX` y `clientY`.
- Animación radial escalonada.
- Nombres, colores e iconos configurables.
- Cierre mediante clic fuera o `Escape`.
- Navegación con teclado.
- Activación global o limitada a un elemento.
- Callback de selección controlado por la aplicación.
- Sin fondos, anillos o superficies decorativas.
- API pública centralizada en un único `index.ts`.

## Requisitos

- React con soporte para Hooks.
- TypeScript.
- Tailwind CSS 4.

Cuando la carpeta se encuentra dentro de `src`, Tailwind detecta sus clases
automáticamente. Si se distribuye como un paquete externo, la aplicación deberá
incluir su ruta mediante la configuración `@source` de Tailwind.

Ejemplo orientativo:

```css
@import "tailwindcss";
@source "../node_modules/nombre-del-paquete/dist";
```

La ruta exacta depende de cómo se publique el componente.

## Importación

La aplicación consumidora solo debe utilizar el punto de entrada público:

```tsx
import { ContextualCircularMenu } from './components/circular-menu'
```

No se deben importar directamente los átomos, moléculas, hooks u organismos
internos.

## Uso básico

Los nombres pertenecen a la aplicación consumidora:

```tsx
import { ContextualCircularMenu } from './components/circular-menu'

const nameButton = [
  'Dashboard',
  'Usuarios',
  'Configuración',
  'Cerrar sesión',
]

const buttonColors = [
  '#3b82f6',
  '#22c55e',
  '#f59e0b',
  '#ef4444',
]

/**
 * Renderiza la aplicación junto con el menú contextual.
 *
 * @export
 * @return {*} Aplicación React.
 */
function App() {
  return (
    <>
      <YourApplication />

      <ContextualCircularMenu
        nameButton={nameButton}
        buttonColors={buttonColors}
        onButtonClick={(buttonName, index) => {
          console.info({ buttonName, index })
        }}
      />
    </>
  )
}

export default App
```

Sin `activationRef`, el clic derecho se captura en todo `document`.

## Limitar la zona de activación

La propiedad `activationRef` permite utilizar el menú únicamente dentro de una
sección de la aplicación:

```tsx
import { useRef } from 'react'
import { ContextualCircularMenu } from './components/circular-menu'

/**
 * Renderiza una zona con menú contextual propio.
 *
 * @export
 * @return {*} Sección interactiva.
 */
function ReportsView() {
  const activationRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={activationRef}>
      <ReportsDashboard />

      <ContextualCircularMenu
        activationRef={activationRef}
        nameButton={['Abrir', 'Editar', 'Duplicar', 'Eliminar']}
        buttonColors={['#2563eb', '#7c3aed', '#0891b2', '#dc2626']}
      />
    </div>
  )
}
```

Fuera de `activationRef`, el menú contextual nativo del navegador permanece
disponible.

## API pública

### `ContextualCircularMenu`

| Propiedad | Tipo | Requerida | Valor inicial | Descripción |
| --- | --- | --- | --- | --- |
| `nameButton` | `string[]` | Sí | — | Nombres de los botones en orden orbital. |
| `buttonColors` | `string[]` | No | Paleta predeterminada | Colores asociados por índice. |
| `buttonIcons` | `IconName[]` | No | Iconos predeterminados | Iconos asociados por índice. |
| `onButtonClick` | `(name, index) => void` | No | — | Notifica la opción seleccionada. |
| `activationRef` | `RefObject<HTMLElement>` | No | `document` | Limita la zona sensible al clic derecho. |
| `zIndex` | `number` | No | `1000` | Capa utilizada por el overlay. |

Si hay menos colores o iconos que nombres, los valores se reutilizan
cíclicamente.

Si `nameButton` está vacío, el componente no registra el listener de
`contextmenu` y no bloquea el menú nativo del navegador.

## Iconos disponibles

El tipo `IconName` admite actualmente:

```ts
type IconName =
  | 'archive'
  | 'contact'
  | 'home'
  | 'profile'
  | 'projects'
  | 'services'
```

Ejemplo:

```tsx
const buttonIcons = ['home', 'projects', 'services', 'contact'] as const

<ContextualCircularMenu
  nameButton={nameButton}
  buttonIcons={[...buttonIcons]}
/>
```

Los iconos pueden sustituirse posteriormente en:

```text
atoms/Icon.tsx
types/menu.ts
```

## Colores

La aplicación puede controlar el color de cada opción mediante
`buttonColors`.

Los valores de respaldo están centralizados en:

```text
data/menuItems.ts
```

Exportaciones disponibles:

```ts
DEFAULT_BUTTON_COLORS
DEFAULT_BUTTON_ICONS
```

También pueden importarse desde la API pública:

```tsx
import {
  ContextualCircularMenu,
  DEFAULT_BUTTON_COLORS,
  DEFAULT_BUTTON_ICONS,
} from './components/circular-menu'
```

La aplicación es responsable de proporcionar suficiente contraste entre
colores, iconos y fondos.

## Distancia respecto al puntero

La cercanía de los botones al centro se controla mediante la variable CSS
`--orbit-radius` dentro de:

```text
organisms/CircularMenu.tsx
```

Configuración actual:

```tsx
[--orbit-radius:104px]
min-[420px]:[--orbit-radius:120px]
sm:[--orbit-radius:148px]
lg:[--orbit-radius:170px]
```

Un valor menor acerca los botones al puntero. Un valor mayor amplía la órbita.
El bloque correspondiente está comentado directamente en el código.

## Flujo de interacción

1. El usuario ejecuta un clic derecho.
2. El hook captura `clientX` y `clientY`.
3. El organismo se posiciona con `position: fixed`.
4. Los botones se expanden desde esa coordenada.
5. El foco pasa al primer botón.
6. Pulsar una opción ejecuta `onButtonClick`.
7. La selección no cierra el menú.
8. Un clic fuera o `Escape` cierra el menú.

Un nuevo clic derecho fuera del menú lo recoloca y vuelve a ejecutar la
animación.

## Teclado y accesibilidad

- `ContextMenu`: abre el menú mediante teclado.
- `Shift + F10`: alternativa estándar a la tecla contextual.
- `Escape`: cierra el menú.
- `ArrowRight` y `ArrowDown`: avanzan a la siguiente opción.
- `ArrowLeft` y `ArrowUp`: vuelven a la opción anterior.
- `Home`: mueve el foco a la primera opción.
- `End`: mueve el foco a la última opción.
- `aria-live`: anuncia apertura, cierre y selección.
- `aria-pressed`: comunica la opción activa.
- `focus-visible`: mantiene un indicador de foco perceptible.

Cuando se abre mediante teclado, el menú aparece en el centro del viewport
porque no existen coordenadas de puntero.

La aplicación anfitriona debe mantener una regla equivalente a
`prefers-reduced-motion` si necesita desactivar las animaciones para usuarios
que así lo soliciten.

Ejemplo:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Arquitectura

El componente sigue Atomic Design:

```text
circular-menu/
├── atoms/
│   └── Icon.tsx
├── data/
│   └── menuItems.ts
├── hooks/
│   └── useCircularMenu.ts
├── molecules/
│   └── MenuItemButton.tsx
├── organisms/
│   ├── CircularMenu.tsx
│   └── ContextualCircularMenu.tsx
├── types/
│   └── menu.ts
├── index.ts
└── README.md
```

### Responsabilidades

| Capa | Responsabilidad |
| --- | --- |
| `atoms` | Elementos visuales mínimos, como iconos. |
| `molecules` | Botón individual, tooltip y transformación orbital. |
| `organisms` | Composición radial y API React autocontenida. |
| `hooks` | Eventos globales, posición, foco, teclado y selección. |
| `data` | Valores predeterminados y normalización de configuración. |
| `types` | Contratos internos y públicos de TypeScript. |
| `index.ts` | Único punto de entrada para otras aplicaciones. |

## Efectos sobre la aplicación anfitriona

El componente:

- No añade fondos.
- No crea contenedores de pantalla completa.
- No modifica `body`, `html` ni `#root`.
- No aplica estilos globales.
- No modifica rutas o navegación.
- No ejecuta ninguna acción de negocio por sí mismo.
- Elimina sus listeners cuando se desmonta.

El único comportamiento global deliberado es la captura de `contextmenu`
cuando no se proporciona `activationRef`.

## Consideraciones

- El centro del menú coincide exactamente con el puntero.
- Cerca de los bordes, parte de la órbita puede quedar fuera del viewport.
  Este comportamiento conserva la coordenada exacta solicitada.
- Un número muy elevado de botones puede provocar solapamientos. En ese caso
  debe aumentarse `--orbit-radius` o reducirse el tamaño de los botones.
- Se recomienda montar una única instancia global o utilizar zonas de
  activación que no se solapen.
- El componente no realiza navegación automáticamente. Todas las acciones
  deben implementarse mediante `onButtonClick`.

## Desarrollo

Validaciones utilizadas en este proyecto:

```bash
npm run build
npm run lint
```

Todas las funciones públicas y handlers nombrados siguen documentación JSDoc
con `@export`, `@param` y `@return`.

## Checklist de integración

- [ ] React y Tailwind CSS están disponibles.
- [ ] La ruta del componente es procesada por Tailwind.
- [ ] `nameButton` contiene las opciones de la aplicación.
- [ ] `buttonColors` ofrece contraste suficiente.
- [ ] `onButtonClick` implementa las acciones de negocio.
- [ ] `zIndex` no colisiona con modales o popovers.
- [ ] Se ha decidido entre activación global o `activationRef`.
- [ ] Se ha probado el menú cerca de los bordes del viewport.
- [ ] Se ha verificado la navegación mediante teclado.
- [ ] La aplicación respeta `prefers-reduced-motion`.
