declare module "styled-react-modal" {
  import type {
    AriaAttributes,
    AriaRole,
    ElementType,
    FunctionComponent,
    KeyboardEvent,
    MouseEvent,
    ReactNode,
  } from "react";
  import type { Interpolation } from "styled-components";

  // Props the modal does not use itself go on the element around the content.
  export interface ModalProps extends AriaAttributes {
    role?: AriaRole;
    children?: ReactNode;
    isOpen: boolean;
    allowScroll?: boolean;
    backgroundProps?: object;
    afterOpen?: () => void;
    afterClose?: () => void;
    beforeOpen?: () => void | Promise<void>;
    beforeClose?: () => void | Promise<void>;
    onEscapeKeydown?: (event: KeyboardEvent) => void;
    onBackgroundClick?: (event: MouseEvent) => void;
  }

  export interface ModalProviderProps {
    children: ReactNode;
    backgroundComponent?: ElementType;
  }

  type ModalComponent = FunctionComponent<ModalProps>;

  export const ModalProvider: FunctionComponent<ModalProviderProps>;
  export const BaseModalBackground: ElementType;

  const Modal: ModalComponent & {
    styled: (
      strings: TemplateStringsArray,
      ...interpolations: Interpolation<object>[]
    ) => ModalComponent;
  };
  export default Modal;
}
