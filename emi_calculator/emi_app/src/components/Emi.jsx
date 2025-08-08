import React, { useState } from 'react'
import './Emi.css'

const Emi = () => {
    let [loan_amount,set_loan] = useState(100000)
    let [roi,set_roi] = useState(6.5)
    let [loan_tenure,set_loan_tenure] = useState(5)

    const handleChange = (e) =>{
        let val = (e.target.value.replace(/^0+/, ''))   
        if(val>=1 && val<=1000000000){
            set_loan(val)
        }
        else if(val>1000000000){
            set_loan(1000000000)
        }else{
            set_loan(0)
        }
        
    }

    const handleRoi = (e) => {
        let input = e.target.value;
    
        input = input.replace(/^0+/, '');
    
        const parts = input.split('.');
        if (parts.length > 1) {
            parts[1] = parts[1].slice(0, 2); 
            input = `${parts[0]}.${parts[1]}`;
        }
    
        let roiValue = parseFloat(input);
    
        if (isNaN(roiValue)) {
            set_roi(0);
        } else if (roiValue > 30) {
            set_roi(30);
        } else {
            set_roi(input);
        }
    };
    

    const handleLoan = (e)=>{

        let loan_input = e.target.value;
    
        loan_input = loan_input.replace(/^0+/, '');
    
        const loan_parts = loan_input.split('.');
        if (loan_parts.length > 1) {
            loan_parts[1] = loan_parts[1].slice(0, 2); 
            loan_input = `${loan_parts[0]}.${loan_parts[1]}`;
        }
    
        let roiValue1 = parseFloat(loan_input);
    
        if (isNaN(roiValue1)) {
            set_loan_tenure(0);
        } else if (roiValue1 > 30) {
            set_loan_tenure(30);
        } else {
            set_loan_tenure(loan_input);
        }
    }

    let r = Number(roi) / (12 * 100);
    let n = Number(loan_tenure) * 12;

    let emi = 0;
    let total_payment = 0;
    let total_interst = 0;

    if (n === 0) {
        emi = 0;
        total_payment = 0;
        total_interst = 0;
    } else if (r === 0) {
        emi = loan_amount / n;
        total_payment = emi * n;
        total_interst = total_payment - loan_amount;
    } else {
        emi = loan_amount * (r * ((1 + r) ** n)) / (((1 + r) ** n) - 1);
        total_payment = emi * n;
        total_interst = total_payment - loan_amount;
    }

    const radius = 60; 
    const circumference = 2 * Math.PI * radius; // Formula for circumference: 2πr
    const strokeOffset = isNaN(roi) || isNaN(loan_tenure)
    ? 0
    : circumference - ((Number(roi) + Number(loan_tenure)) / 100) * circumference;

    
  return (
    <div id='parent_form'>
        <div>
            <div className='common_mt'>
                <div className='common_flex'>
                    <label className='common_label'>Loan Amount</label>
                    <input className='numbered_input' type="number" name='loan_amount' min={100000} max={100000000} value={loan_amount} onChange={handleChange}/> 
                </div>
                <br />
                <input type="range" name="loan_amount" min={100000} max={100000000} value={loan_amount}
                onChange={handleChange} className='common_range'
                id="" />
                
            </div>
            <div className='common_mt'>
                <div className='common_flex'>
                    <label className='common_label'>Rate Of Interest</label>
                    <input className='numbered_input' type="number" name='roi' min={1} max={30} value={roi} onChange={handleRoi}   /> 
                </div>
                <br />
                <input type="range" name="roi" min={1} max={30} value={roi}
                onChange={handleRoi} className='common_range'
                id="" />
            </div>
            <div className='common_mt'>
                <div className='common_flex'>
                    <label className='common_label'>Loan Tenure</label>
                    <input className='numbered_input' type="number" name='loan_tenure' min={1} max={30} value={loan_tenure} onChange={handleLoan}   /> 
                </div>
                <br />
                <input type="range" name="loan_tenure" min={1} max={30} value={loan_tenure}
                onChange={handleLoan} className='common_range'
                id="" />
            </div>
            <div className='common_mt' id='common_flex2_parent'>
                <div className='common_flex2'>
                    <p className='common_para_text'>Monthly EMI</p>
                    <p className='common_para_num'>₹{Math.trunc(emi)}</p>
                </div>
                <div className='common_flex2'>
                    <p className='common_para_text'>Principal amount</p>
                    <p className='common_para_num'>₹{loan_amount}</p>
                </div>
                <div className='common_flex2'>
                    <p className='common_para_text'>Total interest</p>
                    <p className='common_para_num'>₹{Math.trunc(total_interst)}</p>
                </div>
                <div className='common_flex2'>
                    <p className='common_para_text'>Total amount</p>
                    <p className='common_para_num'>₹{Math.trunc(total_payment)}</p>
                </div>
            </div>
        </div>
        <div>  
            <div className='common_flex_span'>
                <div>
                    <span className='span1'></span> <span className='common_span_text'>Principle amount</span>
                </div>
                <div>
                    <span className='span2'></span> <span className='common_span_text'>Interest amount</span>
                </div>
            </div>
            <svg width="250" height="250">
                {/* Background Circle */}
                <circle
                cx="150"
                cy="130"
                r={radius}
                stroke="#ddd"
                strokeWidth="20"
                fill="none"
                />
                {/* Progress Circle */}
                <circle
                cx="150"
                cy="130"
                r={radius}
                stroke="blue"
                strokeWidth="20"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                //   strokeLinecap="round"
                transform="rotate(-90 150 130)"
                    />
            </svg>
        </div>
    </div>
    
  )
}

export default Emi