import React from "react";

export default function Display ({ value, formula }) {
    return (
        <div className="display-wrapper">
            <div className="formula-container" aria-hidden="true">
                {formula || '\u00A0'}
            </div>
            <div id="display" className="display-container">
                {value}
            </div>
        </div>
    );
}