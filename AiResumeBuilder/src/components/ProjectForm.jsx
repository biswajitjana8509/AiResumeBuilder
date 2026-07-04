import { Plus, Trash2 } from 'lucide-react';
import React from 'react'

const ProjectForm = ({ data = [], onChange }) => {

    const addProject = () => {
        const newProject = {
            name: "",
            type: "",
            description: ""
        };

        onChange([...(data || []), newProject]); // ✅ safe
    }

    const removeProject = (index) => {
        const updated = data.filter((_, i) => i !== index);
        onChange(updated)
    }

    const updateProject = (index, field, value) => {
        const updated = [...data];
        updated[index] = { ...updated[index], [field]: value };
        onChange(updated)
    }

    return (
        <div>
            <div className='flex items-center justify-between'>
                <div>
                    <h3 className='text-lg font-semibold text-gray-900'>
                        Projects
                    </h3>
                    <p className='text-sm text-gray-500'>Add your Projects</p>
                </div>

                <button
                    onClick={addProject}
                    className='flex items-center gap-2 px-3 py-1 text-sm bg-green-100 text-green-700 rounded hover:bg-green-200'
                >
                    <Plus className='size-4' />
                    Add Projects
                </button>
            </div>

            <div className='space-y-4 mt-6'>
                {data.map((project, index) => (
                    <div key={index} className='p-4 border rounded-lg space-y-3'>

                        <div className='flex justify-between'>
                            <h4>Project #{index + 1}</h4>

                            <button
                                onClick={() => removeProject(index)} // ✅ fixed
                                className='text-red-500 hover:text-red-700'
                            >
                                <Trash2 className='size-4' />
                            </button>
                        </div>

                        <div className='grid md:grid-cols-2 gap-3'>
                            <input
                                value={project.name || ""}
                                onChange={(e) => updateProject(index, "name", e.target.value)} // ✅ fixed
                                type="text"
                                placeholder='Project Name'
                                className='px-3 py-2 text-sm border rounded-lg'
                            />

                            <input
                                value={project.type || ""}
                                onChange={(e) => updateProject(index, "type", e.target.value)} // ✅ fixed
                                type="text"
                                placeholder='Project Type'
                                className='px-3 py-2 text-sm border rounded-lg'
                            />

                            <textarea
                                rows={5}
                                value={project.description || ""}
                                onChange={(e) => updateProject(index, "description", e.target.value)} // ✅ fixed
                                placeholder='Project Description'
                                className='col-span-2 px-3 py-2 text-sm border rounded-lg resize-none'
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ProjectForm