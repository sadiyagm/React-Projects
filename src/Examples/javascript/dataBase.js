// (async function datafetch(){
//     const response= await fetch('.src/Examples/javascript/data.json')
//     const data = await response.json();
//     console.log(data)
// }) ()
//  import data from './data.json'


const data = [
    {
        "id": "1",
        "firstName": "John",
        "lastName": "Doe",
        "imageurl": "https://cdn-icons-png.flaticon.com/512/0/93.png",
        "email": "john67@gmial.com",
        "contact": 3455689876,
        "age": 34,
        "salary": 34000,
        "address": "newtown",
        "dob": "23/04/1995"
    },
    {
        "id": "2",
        "firstName": "Anna",
        "lastName": "Smith",
        "imageurl": "https://cdn-icons-png.flaticon.com/512/0/93.png",
        "email": "smith@gmial.com",
        "contact": 90763478991,
        "age": 45,
        "salary": 95,
        "address": "Bangalore",
        "dob": "23/04/1995"
    },
    {
        "id": "3",
        "firstName": "Peter", "lastName": "Jones",
        "imageurl": "https://cdn-icons-png.flaticon.com/512/0/93.png",
        "email": "peterjones@gmial.com",
        "contact": 234562424,
        "age": 54,
        "salary": 1,
        "address": "New Jersy",
        "dob": "23/04/1995"
    }
]

function fetchdetails() {
    // const response= await fetch('https://cors-anywhere.herokuapp.com/data.json')
    // const data = await response.json();
    // console.log(data)
    let selectedEmp = data
    let selectedEmpid = data.id
    const employees_header = document.querySelector('.employees_header')
    let div = document.createElement('div')
    employees_header.append(div)
    div.classList.add('employees_list')
    let employees_list = document.querySelector('.employees_list')


    // console.log(x)

    employees_list.addEventListener('click', (e) => {

        if (e.target.tagName === 'SPAN') {
            // renderEmployees();
            renderSingleEmp(e)

        }

        if (e.target.tagName === 'I') {
            data.splice(e.target.parentNode.id,1)
            console.log(data)
          

        }




    })



    const renderSingleEmp = (e) => {
        let single_detail = document.querySelector('.single_detail')
        single_detail.innerHTML = `
                 <img class="s_img" src=${data[e.target.id].imageurl}></img>
                  <span class="emp_single_heading">${data[e.target.id].firstName} ${data[e.target.id].lastName}( ${data[e.target.id].age})</span>
                  <span>${data[e.target.id].address}</span>
                  <span>${data[e.target.id].email}</span>
                  <span>${data[e.target.id].contact}</span>
                  <span>${data[e.target.id].dob}</span>
  `
    }


    const renderEmployees = () => {
        data.forEach((elem) => {        
            renderemp(elem)

        })

    }

    const renderemp = (elem) => {
        let span = document.createElement('span')
        span.classList.add('emp_fn')
        div.append(span)
        span.setAttribute("id", elem.id)
        span.innerHTML = `${elem.firstName} ${elem.lastName} <i class="employeeData">X</i>`
    }


    renderEmployees()

    //add employees
    let add_button = document.querySelector('.add_button')
    let Employeeadd = document.querySelector('.Employeeadd')
    let addEmployeecreate_submit = document.querySelector('.addEmployeecreate_submit')



    add_button.addEventListener('click', () => {

        Employeeadd.style.display = "flex"
    })
    Employeeadd.addEventListener('click', (e) => {
        // if(e.target.className='Employeeadd'){
        //     Employeeadd.style.display='none'

        // }
    })
    addEmployeecreate_submit.addEventListener('click', () => {

        Employeeadd.style.display = 'none'
    })

    //to submit the employees
    let addEmployeecreate = document.querySelector('.addEmployeecreate')
    addEmployeecreate.addEventListener('submit', (e) => {
        e.preventDefault()
        const formdata = new FormData(addEmployeecreate)
        let values = [...formdata.entries()]
        let final = {}
        values.forEach((elem) => {
            final[elem[0]] = elem[1]
        })
        let date = new Date()

        let emp_id = data.length + 1

        data.push({

            "id": emp_id,
            "firstName": final.firstName,
            "lastName": final.lastName,
            "imageurl": final.imageurl,
            "email": final.email,
            "contact": final.contact,
            "age": date.getFullYear() - final.dob.slice(0, 4),
            "salary": final.salary,
            "address": final.address,
            "dob": final.dob

        })



        renderemp(final)
        addEmployeecreate.reset()
        // console.log(data)
    })

    ///delete employees




}

fetchdetails();

