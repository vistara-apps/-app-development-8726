import { useState, useCallback } from 'react';

export const useBusinessModel = () => {
  const [businessModels, setBusinessModels] = useState([]);
  const [currentModel, setCurrentModel] = useState(null);

  const createBusinessModel = useCallback((templateId = null) => {
    const newModel = {
      id: Date.now().toString(),
      templateId,
      name: '',
      description: '',
      targetAudience: '',
      valueProposition: '',
      revenueStreams: [],
      costStructure: [],
      pricingTiers: [],
      retentionStrategies: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    setCurrentModel(newModel);
    return newModel;
  }, []);

  const updateBusinessModel = useCallback((updates) => {
    if (!currentModel) return;
    
    const updatedModel = {
      ...currentModel,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    setCurrentModel(updatedModel);
    
    // Update in list if it exists
    setBusinessModels(prev => {
      const index = prev.findIndex(model => model.id === updatedModel.id);
      if (index >= 0) {
        const newModels = [...prev];
        newModels[index] = updatedModel;
        return newModels;
      }
      return prev;
    });
    
    return updatedModel;
  }, [currentModel]);

  const saveBusinessModel = useCallback(() => {
    if (!currentModel) return;
    
    setBusinessModels(prev => {
      const exists = prev.some(model => model.id === currentModel.id);
      if (exists) {
        return prev.map(model => 
          model.id === currentModel.id ? currentModel : model
        );
      }
      return [...prev, currentModel];
    });
  }, [currentModel]);

  const loadBusinessModel = useCallback((id) => {
    const model = businessModels.find(model => model.id === id);
    if (model) {
      setCurrentModel(model);
    }
    return model;
  }, [businessModels]);

  return {
    businessModels,
    currentModel,
    createBusinessModel,
    updateBusinessModel,
    saveBusinessModel,
    loadBusinessModel,
    setCurrentModel,
  };
};