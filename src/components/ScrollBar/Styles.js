const scrollbar = {
    position: 'relative',
    overflow: 'hidden',
    width: '100%',
    height: '100%',
}
const horizontalContainerStyles = {
    position: 'absolute',
    height: '6px',
    transition: 'opacity 200ms ease 0s',
    opacity: '0',
}
const horizontalScrollbarStyles = {
    position: 'relative',
    display: 'block',
    height: '100%',
    cursor: 'pointer',
    borderRadius: 'inherit',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    width: '0px',
}
const verticalContainerStyles = {
    position: 'absolute',
    width: '4px',
    transition: 'opacity 200ms ease 0s',
    opacity: '0',
    right: '2px',
    top: '2px',
    bottom: '2px',
    zIndex: '100',
}
const verticalScrollbarStyles = {
    position:' relative',
    display: 'block',
    width: '100%',
    height: '30px',
    transform: 'translateY(0px)',
    backgroundColor: 'var(--scroll-thumb-bg)',
    borderRadius: '2px',
}
export {
    scrollbar,
    horizontalContainerStyles,
    horizontalScrollbarStyles,
    verticalContainerStyles,
    verticalScrollbarStyles
}