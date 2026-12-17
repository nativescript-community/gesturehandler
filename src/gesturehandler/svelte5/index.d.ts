// Types only: the attributes the plugin adds to the Svelte 5 elements, for svelte-check.
// An app gets them with `import type {} from '@nativescript-community/gesturehandler/svelte5';` (nothing to run).
import type { View } from '@nativescript/core';
import type {} from '@nativescript-community/svelte-native'; // brings in the svelteNative.JSX types
import type {} from '../gesturehandler'; // brings in the `View` augmentation used below

declare global {
    namespace svelteNative.JSX {
        interface ViewAttributes {
            /** the handler options of the gesture, or a function building them from the view, its handler tag and the root view tag */
            tapGestureOptions?: View['tapGestureOptions'];
            panGestureOptions?: View['panGestureOptions'];
            doubleTapGestureOptions?: View['doubleTapGestureOptions'];
            longPressGestureOptions?: View['longPressGestureOptions'];
            swipeGestureOptions?: View['swipeGestureOptions'];
            pinchGestureOptions?: View['pinchGestureOptions'];
            rotationGestureOptions?: View['rotationGestureOptions'];
            /** the view takes the touch exclusively: no other view / parent handles it while it is active */
            exclusiveTouch?: boolean;
            /** Android: the parent does not intercept the touch events of the view */
            disallowInterceptTouch?: boolean;
        }
        // GestureRootView adds no property to GridLayout: only the gesture ones every view has
        interface GestureRootViewAttributes extends GridLayoutAttributes {}
        interface IntrinsicElements {
            gesturerootview: GestureRootViewAttributes;
        }
    }
}
