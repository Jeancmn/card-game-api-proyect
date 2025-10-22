import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import supabase from '../config/database';
import { CreateCardDTO, UpdateCardDTO } from '../models/types';

export const getAllCards = async (_req: Request, res: Response): Promise<void> => {
  try {
    const { data, error } = await supabase
      .from('cards')
      .select(`
        *,
        card_type:card_types(*),
        city:cities(*)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export const getCardById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('cards')
      .select(`
        *,
        card_type:card_types(*),
        city:cities(*)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;

    if (!data) {
      res.status(404).json({ success: false, error: 'Card not found' });
      return;
    }

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export const createCard = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const cardData: CreateCardDTO = req.body;

    const { data, error } = await supabase
      .from('cards')
      .insert([cardData])
      .select(`
        *,
        card_type:card_types(*),
        city:cities(*)
      `)
      .single();

    if (error) throw error;

    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export const updateCard = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const { id } = req.params;
    const cardData: UpdateCardDTO = req.body;

    const { data, error } = await supabase
      .from('cards')
      .update(cardData)
      .eq('id', id)
      .select(`
        *,
        card_type:card_types(*),
        city:cities(*)
      `)
      .single();

    if (error) throw error;

    if (!data) {
      res.status(404).json({ success: false, error: 'Card not found' });
      return;
    }

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export const deleteCard = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('cards')
      .delete()
      .eq('id', id);

    if (error) throw error;

    res.json({ success: true, message: 'Card deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export const getCardsByType = async (req: Request, res: Response): Promise<void> => {
  try {
    const { typeId } = req.params;

    const { data, error } = await supabase
      .from('cards')
      .select(`
        *,
        card_type:card_types(*),
        city:cities(*)
      `)
      .eq('card_type_id', typeId);

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export const getCardsByCity = async (req: Request, res: Response): Promise<void> => {
  try {
    const { cityId } = req.params;

    const { data, error } = await supabase
      .from('cards')
      .select(`
        *,
        card_type:card_types(*),
        city:cities(*)
      `)
      .eq('city_id', cityId);

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export const getCardsByPowerRange = async (req: Request, res: Response): Promise<void> => {
  try {
    const { min, max } = req.params;

    const { data, error } = await supabase
      .from('cards')
      .select(`
        *,
        card_type:card_types(*),
        city:cities(*)
      `)
      .gte('power_level', min)
      .lte('power_level', max);

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: (error as Error).message });
  }
};
