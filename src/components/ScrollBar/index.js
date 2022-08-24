import {
    scrollbar,
    horizontalContainerStyles,
    horizontalScrollbarStyles,
    verticalContainerStyles,
    verticalScrollbarStyles} from './Styles.js'
import { Scrollbars } from 'react-custom-scrollbars';
function ScrollBar({children,className,onScrollFrame}) {
    return ( 
        <Scrollbars className={className} style={scrollbar}
            onScrollFrame={onScrollFrame}
            renderTrackHorizontal={()=> (
                <div className="track-horizontal" style={horizontalContainerStyles}></div>
            )}
            renderTrackVertical={()=> (
                <div className="track-vertical" style={verticalContainerStyles}></div>
            )}
            renderThumbHorizontal={()=>(
                <div style={horizontalScrollbarStyles}></div>
            )}
            renderThumbVertical={()=>(
                <div className="thumb-vertical" style={verticalScrollbarStyles}></div>
            )}
            autoHide={true}
            autoHideDuration={500}
        >
            {children}
                
        </Scrollbars>
     );
}

export default ScrollBar;