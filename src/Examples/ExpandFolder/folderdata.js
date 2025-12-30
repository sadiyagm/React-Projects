
const explorer={
name:"root",
isfolder:"true",
items:[
    {
        name:"public",
        isfolder:"true",
        items:[{
            name:"public nester1",
            isfolder:true,
            items:[{
                name:"index.html",
                isfolder:false
            },
            {
                name:"hello.html",
                isfolder:false
            },

        ]
        },
        {
            name:"public_nester_file",
            isfolder:false
        }
    ],

    },
    {
        name:"src",
        isfolder:true,
        items:[
            {
                name:"app.js",
                isfolder:false
            },
            {
                name:"index.html",
                isfolder:false
            },
            {
                name:"style.css",
                isfolder:false
            }
        ]

    },
    ,{
        name:"packsge.json",
        isfolder:false
    }


]


}

export default explorer