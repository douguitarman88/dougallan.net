import { createClient } from '@/utils/supabase/server';
import { CategorySelectOption } from '@/interfaces/ICategory';
import { mapCategorySelectOption } from '@/utils/mappers/category';

export async function getCategorySelectOptions() {

    const supabase = await createClient();
    const { data: data, error } = await supabase.rpc('get_categories');

    let categorySelectOptions: CategorySelectOption[] = [];

    if (error) {
        console.error('FULL SUPABASE ERROR:', JSON.stringify(error, null, 2));
        throw error;
    }
    
    categorySelectOptions = (data ?? []).map(mapCategorySelectOption);

    return categorySelectOptions;
}