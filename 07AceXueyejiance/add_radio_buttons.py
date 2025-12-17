#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import re

# 读取文件内容
with open('/Users/hh101/Desktop/2025HTML/Cursor/0411A-ing/07AceXueyejiance/07Ace_publish_assessment.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 找到所有题目
question_pattern = r'<div class="question-item">(.*?)</div>'
questions = re.findall(question_pattern, content, re.DOTALL)

# 为每个题目添加单选按钮
updated_content = content
for i, question in enumerate(questions, 1):
    # 找到当前题目的所有选项
    option_pattern = r'<div class="option-item">(.*?)</div>'
    options = re.findall(option_pattern, question, re.DOTALL)
    
    # 创建更新后的题目内容
    updated_question = question
    for j, option in enumerate(options):
        # 获取选项字母和内容
        match = re.match(r'^([A-Z])\s*(.*)$', option.strip())
        if match:
            option_letter = match.group(1)
            option_text = match.group(2)
            
            # 创建带单选按钮的选项
            new_option = f'<div class="option-item"><input type="radio" name="question{i}" value="{option_letter}">{option_letter} {option_text}</div>'
            
            # 替换原选项
            old_option_str = f'<div class="option-item">{option}</div>'
            updated_question = updated_question.replace(old_option_str, new_option)
    
    # 替换原题目
    old_question_str = f'<div class="question-item">{question}</div>'
    updated_content = updated_content.replace(old_question_str, f'<div class="question-item">{updated_question}</div>')

# 保存更新后的内容
with open('/Users/hh101/Desktop/2025HTML/Cursor/0411A-ing/07AceXueyejiance/07Ace_publish_assessment.html', 'w', encoding='utf-8') as f:
    f.write(updated_content)

print(f"已成功为{len(questions)}道题添加了单选按钮。")