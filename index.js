 //First proj code
        let count = 0;

        function increase(){
            count++;
            document.getElementById("count").innerText = count;
            console.log(count);
        }

        function decrease(){
            count--;
            document.getElementById("count").innerText = count;
            console.log(count)
        }

        //Second proj code 

        function appendValue(value){
            document.getElementById("result").value += value;
            console.log(value)
        }

        function clearResult(){
            document.getElementById("result").value = "";
        }

        function deleteLast(){
            let current = document.getElementById("result").value;
            document.getElementById("result").value = current.slice(0,-1);
        }

        function calculate(){
            try{
                let result = eval(document.getElementById("result").value);
                document.getElementById("result").value = result;   
                console.log(result)
            }catch{
                document.getElementById("result").value = "Error";
            }
        }
