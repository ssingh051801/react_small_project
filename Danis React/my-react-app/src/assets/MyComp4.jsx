function MyComp4(){

    let UserData = [
        { 
            _id:1,
            firstName: "John",
            lastName: "King",
            gender:'male',
            email: "john.king@abc.com",
            salary: 5000,
            department: { 
                        "name":"HR" 
                    }
        },
        { 
            _id:2,
            firstName: "Sachin",
            lastName: "Tendulkar",
            gender:'male',
            email: "sachin.t@abc.com",
            salary: 8000,
            department: { 
                        "name":"Finance" 
                    }
        },
        { 
            _id:3,
            firstName: "Virat",
            lastName: "kohli",
            gender:'male',
            email: "kohli@abc.com",
            salary: 7500,
            department: { 
                        "name":"Marketing" 
                    }
        },
        { 
            _id:4,
            firstName: "Rohini",
            lastName: "Sharma",
            gender:'female',
            email: "roh@abc.com",
            salary: 5000, 
            department: { 
                        "name":"HR" 
                    }
    
        },
        { 
            _id:5,
            firstName: "Sagar",
            lastName: "Kushwaha",
            gender:'male',
            email: "kapil.d@abc.com",
            salary: 4500,
            department: { 
                        "name":"Finance" 
                    }
    
        },
        { 
            _id:6,
            firstName: "Amit",
            lastName: "Kumar",
            gender:'male',
            email: "amit.b@abc.com",
            salary: 7000,
            department: { 
                        "name":"Marketing" 
                    }
        }
    ];


    return(

        <>
        <table className="table table-bordered">
            <thead className="table-dark">
                <tr>
                    <th>Emp ID</th>
                    <th>Emp Name</th>
                    <th> Emp MailId</th>
                    <th>Emp Gender</th>
                    <th>Emp Salary</th>
                </tr>
            </thead>

            <tbody>
                {
                    UserData.map((record)=>(
                <tr>
                    <td>{record._id}</td>
                    <td>{record.firstName}</td>
                    <td>{record.email}</td>
                    <td>{record.gender}</td>
                    <td>{record.salary}</td>
                </tr>
                    ))
                }
            </tbody>
        </table>
        </>
              

    );
}

export default MyComp4;