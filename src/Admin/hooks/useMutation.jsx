import React from 'react'

const useMutation = (apifun,data) => {

const mutate = async() =>{
     try {
        const res = await apifun(data)
        return res?.data;
    } catch (error) {
        console.log(error)
    }
}
return {mutate}
}

export default useMutation