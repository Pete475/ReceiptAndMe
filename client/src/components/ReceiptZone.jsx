import React, {useState} from 'react'; 
import Dropzone from './Dropzone'; 
import ExportButton from './ExportButton';


export function ReceiptZone() {

    const [receiptList, setReceiptList] = useState([]); 

    return (
        <div>
            < Dropzone onDrop={newReceipts => setReceiptList(newReceipts)}/>
            <ul>
                {receiptList.map((receipt, index) => (
                    <li key={receipt.id || index}>
                        <span>{receipt.description}</span> - <span>{receipt.amount}</span>
                    </li>
                ))}
            </ul>
            <ExportButton receiptList={receiptList} /> 
        </div>
    );
}

