import {ref, reactive} from "vue";

export function useContactSupport()
{
    let message=ref([]);
    let validationErrors=reactive([]);
    const submitContactSupport=async(data)=>{
        await validateData(data);
        if(validationErrors.length>0){
            return validationErrors;
        }
        else{ }
    }

    const validateData=async(data)=>{
        validationErrors.splice(0);
        if(data.subject=="")
        {
            validationErrors.push('subject is required');
        }
        if(data.queryType=='')
        {
            validationErrors.push('query type is required');
        }
        if(data.description=='')
        {
            validationErrors.push('description is required');
        }
        if(data.deviceType=='')
        {
            validationErrors.push('device type is required');
        }
        if(data.deviceNumber=='')
        {
            validationErrors.push('device number is required');
        }
    }

    return {
        submitContactSupport,
        message,
        validationErrors,
    }
}
