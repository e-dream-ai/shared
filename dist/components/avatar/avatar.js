import { jsx as _jsx } from "react/jsx-runtime";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { AvatarPlaceholder, StyledAvatar } from "./avatar.styled.js";
export const Avatar = ({ children, url, size }) => url ? (_jsx(StyledAvatar, { size: size, url: url, children: children })) : (_jsx(AvatarPlaceholder, { size: size, children: _jsx(FontAwesomeIcon, { icon: faUser }) }));
