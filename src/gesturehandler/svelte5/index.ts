// The single entry of a Svelte 5 app: `register()` for the `gesturerootview` element and the typings of the attributes the plugin adds.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import type { View } from '@nativescript/core';
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type {
    FlingGestureHandlerOptions,
    LongPressGestureHandlerOptions,
    PanGestureHandlerOptions,
    PinchGestureHandlerOptions,
    RotationGestureHandlerOptions,
    TapGestureHandlerOptions
} from '../gesturehandler';

/** the handler options of a gesture, or a function building them from the view, its handler tag and the root view tag */
type GestureOptions<Options> = Partial<Options> | ((view: View, tag: number, rootTag: number) => Partial<Options>);

/** the attributes of `<gesturerootview>`: to type it under another name, see "Svelte 5" in the README */
export type GestureRootViewAttributes = svelteNative.JSX.GestureRootViewAttributes;

/** registers `gesturerootview`. Lazy: the plugin is only loaded when the tag is used. */
export function register() {
    registerNativeViewElement('gesturerootview', () => require('..').GestureRootView);
}

declare global {
    namespace svelteNative.JSX {
        // not tied to a tag name: they are valid on any element, whatever name it is registered under
        interface ViewAttributes {
            tapGestureOptions?: GestureOptions<TapGestureHandlerOptions>;
            panGestureOptions?: GestureOptions<PanGestureHandlerOptions>;
            doubleTapGestureOptions?: GestureOptions<TapGestureHandlerOptions>;
            longPressGestureOptions?: GestureOptions<LongPressGestureHandlerOptions>;
            swipeGestureOptions?: GestureOptions<FlingGestureHandlerOptions>;
            pinchGestureOptions?: GestureOptions<PinchGestureHandlerOptions>;
            rotationGestureOptions?: GestureOptions<RotationGestureHandlerOptions>;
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
