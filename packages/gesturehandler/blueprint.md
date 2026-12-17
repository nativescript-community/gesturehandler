{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

{{ template:toc }}

## Installation

Run the following command from the root of your project:

`ns plugin add {{ pkg.name }}`

## API

We need to do some wiring when your app starts, so open `app.ts` and add this before creating any View/App/Frame:

##### TypeScript

```ts
import { install } from '@nativescript-community/gesturehandler';
install();
```

You create a gesture handler using something like this:

```typescript
import { GestureHandlerTouchEvent, GestureHandlerStateEvent, GestureStateEventData, GestureTouchEventData, HandlerType, Manager } from '@nativescript-community/gesturehandler';

function onGestureTouch(args: GestureTouchEventData) {
    const { state, extraData, view } = args.data;
    view.translateX = extraData.translationX;
    view.translateY = extraData.translationY;
}
function onGestureState(args: GestureStateEventData) {
    const { state, prevState, extraData, view } = args.data;
    console.log('onGestureState', state, prevState, view, extraData);
}
const manager = Manager.getInstance();
const gestureHandler = manager.createGestureHandler(HandlerType.PAN, 10, {
    shouldCancelWhenOutside: false
});
gestureHandler.on(GestureHandlerTouchEvent, onGestureTouch, this);
gestureHandler.on(GestureHandlerStateEvent, onGestureState, this);
gestureHandler.attachToView(view);
```

Right now you must not forget to store the `gestureHandler` somewhere or the gesture won't work on iOS (native object being released). This will be fixed in future versions.

Now about the API. All the gestures for the react counterpart exist with the same options and the same event `extraData`.

## GestureRootView

For the gestures to work correctly we need a `root` view which knows how to handle the gestures.
If using `Page` (thus `Frame`) you don't need to do anything.
In case you don't (drawer root view, modals, ...) then you can wrap your views in a `GestureRootView` which inherits `GridLayout`

## Svelte 5

`@nativescript-community/gesturehandler/svelte5` registers `<gesturerootview>` and types it, with the gesture attributes the plugin adds to every view (`tapGestureOptions`, `panGestureOptions`, `doubleTapGestureOptions`, `longPressGestureOptions`, `swipeGestureOptions`, `pinchGestureOptions`, `rotationGestureOptions`, `exclusiveTouch`, `disallowInterceptTouch`) for `svelte-check`:

```ts
import { register } from '@nativescript-community/gesturehandler/svelte5';

register(); // registers `gesturerootview`, nothing is loaded until the tag is used
```

```svelte
<gesturerootview rows="auto" panGestureOptions={{ minDist: 5 }}>
    <label text="drag me" tapGestureOptions={(view, tag, rootTag) => ({ numberOfTaps: 1 })}></label>
</gesturerootview>
```

The `*GestureOptions` and `exclusiveTouch` / `disallowInterceptTouch` attributes are not tied to a tag name: they are typed on every element, whatever name it is registered under.

### Another tag name

To use the root view under another name, register it and declare its attributes (the exported `GestureRootViewAttributes`), in a `.ts` file of your app:

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { GestureRootViewAttributes } from '@nativescript-community/gesturehandler/svelte5';

registerNativeViewElement('myroot', () => require('@nativescript-community/gesturehandler').GestureRootView);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            myroot: GestureRootViewAttributes;
        }
    }
}
```

At runtime the case of the name does not matter (svelte-native lower-cases it). `svelte-check` only types a tag written exactly as it is declared in `IntrinsicElements`: `<myRoot>` for a declared `myroot` is accepted but not checked. Declare the name in lowercase and write it in lowercase.

## Overriding Nativescript gestures

This plugin can also override N gestures completely. This would give much more control over gestures and especially would allow to correctly handle simultaneous gestures likes `tap` and `longpress`.

To do that 

## Credits

This is a port of [react-native-gesturehandler](https://kmagiera.github.io/react-native-gesture-handler/).
The source is based on the source code by [Krzysztof Magiera](https://github.com/kmagiera). Don't hesitate to go and thank him for his work!

### Examples:

- [Basic](demo-snippets/vue/Basic.vue)
  - A basic example showing that overriding N gestures works, even in modals

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
