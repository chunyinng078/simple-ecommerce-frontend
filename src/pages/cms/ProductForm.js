import React from 'react';
import { useEffect } from 'react';
import Nav from '../../components/cms/Nav';
import ProductForm from '../../components/cms/Form';
const CmsProductForm = () => {
    const id = window.location.pathname.split('/').pop();
    useEffect(() => {
        if(!isNaN(id)){
        document.title = "Edit Product";
        }else{
            document.title = "Add Product";
        }
    }, []);
    if(!isNaN(id)){
        
        return (
            <div>
                <div>
                    <Nav />
                </div>
               
                <div className="rounded shadow mx-4 p-3 mt-3 bg-cyan-100	">
                <div className="mx-3">
                    <ProductForm />
                </div>
                </div>
            </div>
        );
    }


 
    return (
        <div>
            <div>
                <Nav />
            </div>
           
            <div className="rounded shadow mx-4 p-3 mt-3 bg-cyan-100	">
            <div className="mx-3">
                <ProductForm isEditing={id} />
            </div>
            </div>
        </div>
    );
};

export default CmsProductForm;