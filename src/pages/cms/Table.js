import React from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import DataTable from '../../components/cms/Table';
import Nav from '../../components/cms/Nav';

const CmsTable = () => {
    let url = window.location.pathname;

    const type = url.substring(url.lastIndexOf('/') + 1);
    useEffect(() => {
        document.title = "view " + type;
    }, []);
    return (
        <div>
            <div>
                <Nav />
            </div>

            <div className="flex justify-between mx-4 mt-3">
                <h1 className="text-2xl font-bold">List of {type}</h1>
                {type == 'products' ? <Link to="/admin/products" className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">Add Product</Link> : null}
            </div>
           
            <div className="rounded shadow mx-4 p-3 mt-3 bg-cyan-100	">
                <div className="mx-3">
                    <DataTable  type={type}/>
                </div>
            </div>
        </div>
    );
};

export default CmsTable;