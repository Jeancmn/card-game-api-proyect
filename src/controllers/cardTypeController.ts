import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import supabase from '../config/database';
import { CreateCardTypeDTO } from '../models/types';

export const getAllCardTypes = async (_req: Request, res: Response): Promise<void> => {
  try {
    const { data, error } = await supabase
      .from('card_types')
      .select('*')
      .order('name', { ascending: true });

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export const getCardTypeById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('card_types')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;

    if (!data) {
      res.status(404).json({ success: false, error: 'Card type not found' });
      return;
    }

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export const createCardType = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const cardTypeData: CreateCardTypeDTO = req.body;

    const { data, error } = await supabase
      .from('card_types')
      .insert([cardTypeData])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export const updateCardType = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const { id } = req.params;
    const cardTypeData: CreateCardTypeDTO = req.body;

    const { data, error } = await supabase
      .from('card_types')
      .update(cardTypeData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    if (!data) {
      res.status(404).json({ success: false, error: 'Card type not found' });
      return;
    }

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export const deleteCardType = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('card_types')
      .delete()
      .eq('id', id);

    if (error) throw error;

    res.json({ success: true, message: 'Card type deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: (error as Error).message });
  }
};
