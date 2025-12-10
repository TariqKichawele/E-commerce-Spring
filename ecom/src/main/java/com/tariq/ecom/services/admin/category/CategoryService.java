package com.tariq.ecom.services.admin.category;

import com.tariq.ecom.entity.Category;
import com.tariq.ecom.dto.CategoryDTO;

public interface CategoryService {

    Category createCategory(CategoryDTO categoryDTO);
}
