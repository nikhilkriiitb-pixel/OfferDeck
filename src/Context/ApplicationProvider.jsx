
import React, { createContext, useContext, useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom'
import { MORE_APPLICATIONS } from '../utils/Data';


const ApplicationContext = createContext();

const STORAGE_KEY='offerdeck_applications_v1'

function saveApplicationsToStorage(data){
    localStorage.setItem(STORAGE_KEY,JSON.stringify(data));
}

function getInitialApplications(){

    const saved = localStorage.getItem(STORAGE_KEY);
    if(saved){
        return JSON.parse(saved)
    }
    return MORE_APPLICATIONS;
}


const ApplicationProvider = ({ children }) => {

    const [application, setApplication] = useState(getInitialApplications);

    useEffect(() => {
      saveApplicationsToStorage(application)
    }, [application])
    

    function updateStatus(id, newStatus) {
        const updatedList = application.map((app) => {
            if (app.id === id) {
                return { ...app, status: newStatus };
            }
            return app;
        });

        setApplication(updatedList);
    }


    function addApplication(formData){

        const obj = {
            id: Date.now(),
            company: formData.company,
            role: formData.role,
            location: formData.location,
            appliedDate: formData.appliedDate,
            stipend: formData.stipend,
            notes: formData.notes,
            status: formData.status || 'Applied',
        };

        setApplication((prev) => [obj, ...prev])
    }

    function DeleteApplication(id){
        setApplication((prev) => prev.filter((item) => item.id !== id));
    }

    return (
        <ApplicationContext.Provider value={{ application, updateStatus ,addApplication,DeleteApplication }}>
            {children}
        </ApplicationContext.Provider>
    );
};

export default ApplicationProvider;

export function useApplication() {
    return useContext(ApplicationContext);
}