let tableNumerInput = document.querySelector('#tableNumerInput')
let LimitNumerInput = document.querySelector('#LimitNumerInput')
let result = document.querySelector('.result')


document.querySelector('#generateBtn').addEventListener('click', function(){
    result.innerHTML = ""
    if(!tableNumerInput.value || !LimitNumerInput.value){
        result.style.color = 'red'
            result.style.fontSize = '20px'
            return  result.innerHTML = "Enter a valid Number"
        }
        if(tableNumerInput.value <= 0  || LimitNumerInput.value <= 0 ){
            result.style.color = 'red'
            result.style.fontSize = '20px'
            return  result.innerHTML = "Enter a greater than 0"
        }

        let tableNumber = Number(tableNumerInput.value); 

        if(tableNumber && LimitNumerInput.value){
             result.style.color = 'black'
            tableNumber.innerHTML = '' 
            LimitNumerInput.value.innerHTML = ''
            
            for (i = 1 ; i <= LimitNumerInput.value ; i++ ){
                let resultItem = document.createElement('li')
                resultItem.setAttribute('class' , 'resultItem')
                resultItem.innerHTML = `${tableNumber}  x  ${i} = ${tableNumber * i}`
                result.appendChild(resultItem)
                console.log(i)
            }
        }
    tableNumerInput.value = '';
    LimitNumerInput.value = '';
})