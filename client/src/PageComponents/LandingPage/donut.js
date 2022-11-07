import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
const DonutChart = styled.div`
@keyframes donut-fill {
	to{
		stroke-dasharray: 0 100;
	}
}
@keyframes text-slideup {
	from {
		opacity: 0;
		transform: translateY(0%);
	}
	to {
		opacity: 1;
		transform: translateY(-50%);
	}
}
.donut 
{
	width: 20px;
	height: 80px;
	position: relative;
	margin: auto;
}
.donut__frame,.donut__circle 
{
	stroke-width:0.155rem;
	fill: none;	
}
.donut__frame 
{
	stroke:#cde3ff;	
}
.donut__circle 
{
	stroke:#5291dd;
	stroke-linecap: round;
}
.donut__canvas 
{
	width: 100px;
	height: 100%;
	display: block;
	position: relative;
	z-index: 2;
	margin-left: -50px;
    top:-170%;
}
.donut__circle 
{
	transform: rotate(-90deg);
	transform-origin: 50% 50%;
}
.donut__circle[stroke-dasharray='0 100'] 
{
	stroke: none;
}
.donut__text {
	color: rgb(0, 0, 241);
	font-size: 14px;
	margin-left: -30px;
	padding: 30px;
    letter-spacing: 0.015rem;
	position: absolute;
	top: -120%;
	right: 0;
	left: 0;
	z-index: 3;
	transform: translateY(-50%);
	background-color: #cde3ff; 
	border-radius: 100%; 
	height:3px;
	width:2px;	
}
.progressText{
	// &&&&{
	// position: relative;
	// left:-7px;
	// top:-7px;
	// }
}`

const SIZE = 34;
const PREFIX = 'donut';
const halfSize = SIZE / 2;
const circleProps = {
    cx: halfSize,
    cy: halfSize,
    r: halfSize - 1
};
const getClassName = (p, c) => `${p}${c}`;
const renderProgress = progress =>
    <div className="progressText">
        <strong style={{position: 'relative', top: '19px', left: '20px'}}>{progress}</strong>;
	</div>


const Donut = ({ progress = 0, onRender = renderProgress, prefix = PREFIX }) => (
    <DonutChart>
        <div className={getClassName(prefix, progress < 0 ? ' is--negative' : '')}>
            <svg
                className={getClassName(prefix, '__canvas')}
                width={SIZE}
                height={SIZE}
                viewBox={`0 0 ${SIZE} ${SIZE}`}>
                <circle className={getClassName(prefix, '__frame')} {...circleProps}></circle>
                <circle
                    className={getClassName(prefix, '__circle')}
                    strokeDasharray={`${Math.abs(progress * 100) / 5} 100`}
                    {...circleProps}>
                </circle>
            </svg>
            {typeof onRender === 'function' &&
                <div className={getClassName(prefix, '__text')}>
                    {onRender(progress)}</div>}
        </div>
    </DonutChart>
);
Donut.propTypes = {
    progress: PropTypes.number,
    onRender: PropTypes.func,
    prefix: PropTypes.string
};
Donut.defaultProps = {
    progress: 0,
    onRender: renderProgress,
    prefix: PREFIX
};
export { Donut };
export default Donut;
