import React from 'react';
import styled from 'styled-components';

const StyledDonut = styled.div`
    @keyframes donut-fill {
        to {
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

    .donut {
        // width: 5.5rem;
        // height: 4rem;
        width: 4.5rem;
        height: 5.5rem;
        position: relative;
        margin: auto;
    }

    .donut__frame,
    .donut__circle {
        stroke-width: 0.225rem;
        fill: none;
    }

    .donut__frame {
        stroke: #ccc;
    }

    .donut__circle {
        stroke: #0460a9;
        stroke-linecap: round;
    }

    .donut__canvas {
        width: 100%;
        height: 70%;
        display: block;
        position: relative;
        z-index: 2;
    }

    .donut__circle {
        transform: rotate(-90deg);
        transform-origin: 50% 50%;
        animation: donut-fill 2s reverse;
    }

    .donut__circle[stroke-dasharray='0 100'] {
        stroke: none;
    }

    .donut__text {
        font-family: monospace;
        font-size: 1rem;
        letter-spacing: -0.15rem;
        text-align: center;
        position: absolute;
        top: 120%;
        right: 0;
        left: 0;
        z-index: 3;
        transform: translateY(-50%);
        animation: text-slideup 2s linear;
    }

    .donut.is--negative .donut__circle {
        transform: rotate(-90deg) scaleY(-1);
    }

    .donut-complex text {
        font-family: monospace;
        font-size: 1rem;
        font-weight: bold;
        text-shadow: 0 0 0.5rem #fff;
        opacity: 0;
        transition: opacity 0.35s ease-in-out 1s;
    }

    .donut-complex circle {
        fill: none;
        transition: stroke-dashoffset 1s ease-in-out;
    }

    .donut-complex:not(.donut-complex--loaded) circle {
        stroke-dashoffset: 0;
    }

    .donut-complex--loaded text {
        opacity: 1;
    }

`;

//let rotateAngle = 0;

const SIZE = 34;
const PREFIX = 'donut';

const halfSize = SIZE / 2;
const circleProps = {
	cx: halfSize,
	cy: halfSize,
	r: halfSize - 1
};

const getClassName = (p, c) => `${p}${c}`;
const renderProgress = progress => <strong></strong>;


const Donut = ({
	progress = 0,
	onRender = renderProgress,
	prefix = PREFIX
}) => (<StyledDonut>
	<div className={getClassName(prefix, progress < 0 ? ' is--negative' : '')}>
		<svg
			className={getClassName(prefix, '__canvas')}
			width={SIZE}
			height={SIZE}
			viewBox={`0 0 ${SIZE} ${SIZE}`}
			xmlns="http://www.w3.org/2000/svg"
		>
			<circle
				className={getClassName(prefix, '__frame')}
				{...circleProps}
			/>

			<circle
				className={getClassName(prefix, '__circle')}
				strokeDasharray={`${Math.abs(progress)} 100`}
				{...circleProps}
			/>
		</svg>
		{typeof onRender === 'function' && (
			<div className={getClassName(prefix, '__text')}>
				{onRender(progress)}
			</div>
		)}
		
	</div>
    </StyledDonut>
);

const Donuts = (props) => (
	<React.Fragment>

		<Donut progress={props.progress} onRender={renderProgress} />
        <div style={{marginLeft: "-21%", marginTop: "8%", color: "#0460a9"}}>
            <h6>{props.renderText}...</h6>
        </div>
	</React.Fragment>
);

export {Donuts};
//ReactDOM.render(<Donuts />, document.getElementById('demo1'));

// ReactDOM.render(<ComplexDonut
// 		size={200}
// 		radius={80}
// 		segments={[
// 			{
// 				color: '#FF8A80',
// 				value: 230
// 			},
// 			{
// 				color: '#FF80AB',
// 				value: 308
// 			},
// 			{
// 				color: '#B9F6CA',
// 				value: 520
// 			},
// 			{
// 				color: '#B388FF',
// 				value: 130
// 			},
// 			{
// 				color: '#8C9EFF',
// 				value: 200
// 			}
// 		]}
// 		thickness={40}
// 		startAngle={-90}
// 	/>, document.getElementById('demo2'))

