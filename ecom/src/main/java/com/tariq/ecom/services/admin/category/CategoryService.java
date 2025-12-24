package com.tariq.ecom.services.admin.category;

import com.tariq.ecom.entity.Category;
import com.tariq.ecom.dto.CategoryDTO;
import java.util.List;

public interface CategoryService {

    Category createCategory(CategoryDTO categoryDTO);
    List<Category> getAllCategories();
}
